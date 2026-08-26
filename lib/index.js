import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'

function resolveDshHome() {
  const configured = process.env.DSH_HOME?.trim()
  return configured ? resolve(configured) : join(homedir(), '.dsh')
}

function dshHomePath(...segments) {
  return join(resolveDshHome(), ...segments)
}

export const name = 'usage-monitor'
export const inject = ['webServer', 'sessions']

const API_PATH = '/api/usage-monitor'
const PERSIST_DELAY_MS = 400

const zeroBuckets = () => ({
  inputTokens: 0,
  outputTokens: 0,
  cacheReadTokens: 0,
  cacheWriteTokens: 0,
})

const zeroDay = () => ({
  tokens: 0,
  inputTokens: 0,
  outputTokens: 0,
  cacheReadTokens: 0,
  cacheWriteTokens: 0,
  samples: 0,
  models: {},
})

const zeroModel = () => ({
  tokens: 0,
  inputTokens: 0,
  outputTokens: 0,
  cacheReadTokens: 0,
  cacheWriteTokens: 0,
  samples: 0,
})

function usageBucketsOf(usage) {
  const inputTokens = Number(usage?.inputTokens) || 0
  const outputTokens = Number(usage?.outputTokens) || 0
  const cacheReadTokens = Number(usage?.cacheReadTokens) || 0
  const cacheWriteTokens = Number(usage?.cacheWriteTokens) || 0
  return { inputTokens, outputTokens, cacheReadTokens, cacheWriteTokens }
}

function bucketTokens(buckets) {
  return buckets.inputTokens + buckets.outputTokens + buckets.cacheReadTokens + buckets.cacheWriteTokens
}

function bucketsEqual(a, b) {
  return a.inputTokens === b.inputTokens
    && a.outputTokens === b.outputTokens
    && a.cacheReadTokens === b.cacheReadTokens
    && a.cacheWriteTokens === b.cacheWriteTokens
}

/** Provider usage samples can arrive twice per (turn, step): chunk usage then the final message usage. */
function usageSampleOf(event) {
  if (event.type === 'assistant/chunk' && event.data?.chunk?.type === 'usage') {
    return { turn: event.data.turn, step: event.data.step, usage: event.data.chunk.usage }
  }
  if (event.type === 'assistant/message' && event.data?.usage) {
    return { turn: event.data.turn, step: event.data.step, usage: event.data.usage }
  }
  return undefined
}

function dateKeyOf(epochMs) {
  const date = new Date(epochMs)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** Fork children inherit a raw parent-log prefix; never bill that prefix again. */
function subagentInheritedEvents(session) {
  const header = session.header
  const isSubagent = header?.origin === 'subagent' || typeof header?.delegationDepth === 'number'
  if (!isSubagent) return 0
  const seedLength = header?.seedLength
  return Number.isSafeInteger(seedLength) && seedLength > 0 ? seedLength : 0
}

function addDelta(target, buckets, sign) {
  target.tokens += bucketTokens(buckets) * sign
  target.inputTokens += buckets.inputTokens * sign
  target.outputTokens += buckets.outputTokens * sign
  target.cacheReadTokens += buckets.cacheReadTokens * sign
  target.cacheWriteTokens += buckets.cacheWriteTokens * sign
}

function applySample(store, dateKey, model, previous, next, sampleIsNew) {
  const delta = {
    inputTokens: next.inputTokens - (previous?.inputTokens ?? 0),
    outputTokens: next.outputTokens - (previous?.outputTokens ?? 0),
    cacheReadTokens: next.cacheReadTokens - (previous?.cacheReadTokens ?? 0),
    cacheWriteTokens: next.cacheWriteTokens - (previous?.cacheWriteTokens ?? 0),
  }

  const day = store.days[dateKey] ??= zeroDay()
  const modelDay = day.models[model] ??= zeroModel()
  addDelta(day, delta, 1)
  addDelta(modelDay, delta, 1)
  if (sampleIsNew) {
    day.samples += 1
    modelDay.samples += 1
  }
}

function isUsageSampleEvent(event) {
  return event.type === 'assistant/chunk' && event.data?.chunk?.type === 'usage'
    || event.type === 'assistant/message' && event.data?.usage !== undefined
}

function isModelEvent(event) {
  return event.type === 'request/header' || event.type === 'request/context'
}

function sanitizeStore(raw) {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return { version: 1, days: {}, watermarks: {} }
  const days = raw.days !== null && typeof raw.days === 'object' && !Array.isArray(raw.days) ? raw.days : {}
  const watermarks = raw.watermarks !== null && typeof raw.watermarks === 'object' && !Array.isArray(raw.watermarks) ? raw.watermarks : {}
  // 手改/损坏文件可能带非数值计数字段；加载时归一，避免聚合被字符串拼接/NaN 污染。
  const numOr0 = (value) => (typeof value === 'number' && Number.isFinite(value) ? value : 0)
  const cleanDays = {}
  for (const key of Object.keys(days)) {
    const d = days[key] !== null && typeof days[key] === 'object' ? days[key] : {}
    const models = d.models !== null && typeof d.models === 'object' ? d.models : {}
    const cleanModels = {}
    for (const name of Object.keys(models)) {
      const m = models[name] !== null && typeof models[name] === 'object' ? models[name] : {}
      cleanModels[String(name)] = {
        tokens: numOr0(m.tokens),
        inputTokens: numOr0(m.inputTokens),
        outputTokens: numOr0(m.outputTokens),
        cacheReadTokens: numOr0(m.cacheReadTokens),
        cacheWriteTokens: numOr0(m.cacheWriteTokens),
        samples: numOr0(m.samples),
      }
    }
    cleanDays[key] = {
      tokens: numOr0(d.tokens),
      inputTokens: numOr0(d.inputTokens),
      outputTokens: numOr0(d.outputTokens),
      cacheReadTokens: numOr0(d.cacheReadTokens),
      cacheWriteTokens: numOr0(d.cacheWriteTokens),
      samples: numOr0(d.samples),
      models: cleanModels,
    }
  }
  return { version: 1, days: cleanDays, watermarks }
}

class UsageMonitorState {
  constructor(ctx) {
    this.ctx = ctx
    this.file = dshHomePath('storages', 'usage-monitor.json')
    this.store = sanitizeStore(this.#loadFile())
    this.sessions = new Map()
    this.persistTimer = undefined
    this.dirty = false
  }

  #loadFile() {
    try {
      return JSON.parse(readFileSync(this.file, 'utf8'))
    } catch (error) {
      if (error?.code !== 'ENOENT') {
        this.ctx?.logger?.warn?.(`usage-monitor: could not read ${this.file} (${String(error)}); starting with an empty history`)
      }
      return undefined
    }
  }

  #persistFileSync() {
    const payload = JSON.stringify({
      version: 1,
      updatedAt: Date.now(),
      days: this.store.days,
      watermarks: this.store.watermarks,
    })
    mkdirSync(dirname(this.file), { recursive: true })
    const tmp = `${this.file}.${process.pid}.${Date.now()}.tmp`
    writeFileSync(tmp, payload, 'utf8')
    renameSync(tmp, this.file)
  }

  schedulePersist() {
    this.dirty = true
    if (this.persistTimer !== undefined) return
    this.persistTimer = setTimeout(() => {
      this.persistTimer = undefined
      this.persistNow()
    }, PERSIST_DELAY_MS)
    this.persistTimer.unref?.()
  }

  persistNow() {
    if (this.persistTimer !== undefined) {
      clearTimeout(this.persistTimer)
      this.persistTimer = undefined
    }
    if (!this.dirty) return
    this.dirty = false
    try {
      this.#persistFileSync()
    } catch (error) {
      this.dirty = true
      this.ctx?.logger?.warn?.(`usage-monitor: persist failed: ${String(error)}`)
      // 瞬时故障（磁盘满/权限抖动）后退避重试一次；定时器已 unref。
      if (this.persistTimer === undefined) {
        this.persistTimer = setTimeout(() => {
          this.persistTimer = undefined
          this.persistNow()
        }, PERSIST_DELAY_MS * 4)
        this.persistTimer.unref?.()
      }
    }
  }

  /** Adopt one live session and fold any events after its persisted watermark. */
  adopt(session) {
    if (this.sessions.has(session)) return
    const id = String(session.id)
    let saved = this.store.watermarks[id]
    let cursor = Number.isInteger(saved?.cursor) && saved.cursor > 0 ? saved.cursor : 0
    // A reused session id starts a fresh, shorter log. Never skip its new events,
    // and drop the old log's dedupe anchor: same (turn, step) is a different request now.
    if (cursor > session.events.length) {
      cursor = 0
      saved = undefined
    }
    // Subagent fork seeds are copies of parent history; count only child work after them.
    const inherited = subagentInheritedEvents(session)
    if (cursor < inherited) cursor = Math.min(inherited, session.events.length)
    const state = {
      cursor,
      model: typeof saved?.model === 'string' ? saved.model : undefined,
      last: saved?.last?.turn !== undefined && saved.last?.buckets ? saved.last : undefined,
    }
    this.sessions.set(session, state)
    this.fold(session)
  }

  /** Fold all unprocessed events of a session. */
  fold(session) {
    const state = this.sessions.get(session)
    if (!state) return
    const id = String(session.id)
    let watermarkDirty = false
    let aggregateDirty = false

    for (let index = state.cursor; index < session.events.length; index += 1) {
      const event = session.events[index]
      state.cursor = index + 1

      if (isModelEvent(event)) {
        const model = event.type === 'request/header'
          ? event.data?.header?.config?.model
          : event.data?.model
        if (typeof model === 'string' && model.length > 0 && model !== state.model) {
          state.model = model
          watermarkDirty = true
        }
      }

      if (!isUsageSampleEvent(event)) continue
      const sample = usageSampleOf(event)
      if (!sample) continue

      const next = usageBucketsOf(sample.usage)
      const previous = state.last !== undefined && state.last.turn === sample.turn && state.last.step === sample.step
        ? state.last.buckets
        : undefined
      if (previous !== undefined && bucketsEqual(previous, next)) {
        watermarkDirty = true
        continue
      }

      const model = state.model ?? 'unknown'
      applySample(this.store, dateKeyOf(event.time), model, previous, next, previous === undefined)
      state.last = { turn: sample.turn, step: sample.step, buckets: next }
      watermarkDirty = true
      aggregateDirty = true
    }

    if (aggregateDirty || watermarkDirty) {
      this.store.watermarks[id] = {
        cursor: state.cursor,
        ...(state.model !== undefined ? { model: state.model } : {}),
        ...(state.last !== undefined ? { last: state.last } : {}),
      }
      this.schedulePersist()
    }
  }

  snapshot() {
    return {
      version: 1,
      generatedAt: Date.now(),
      days: this.store.days,
    }
  }

  dispose() {
    this.persistNow()
    this.sessions.clear()
  }
}

export function apply(ctx) {
  const state = new UsageMonitorState(ctx)

  // Catch up with sessions that are already live when this plugin mounts.
  for (const session of ctx.sessions.list()) state.adopt(session)

  ctx.on('session/created', (session) => {
    state.adopt(session)
  })

  ctx.on('session/event', (session) => {
    if (!state.sessions.has(session)) state.adopt(session)
    state.fold(session)
  })

  ctx.on('session/disposed', (session) => {
    // 会话离开 store 后释放强引用，否则插件 Map 会把整份事件日志
    // （含全部文本 chunk）留到进程结束，长期运行内存无界增长。
    state.sessions.delete(session)
  })

  ctx.on('session/flush', () => {
    state.persistNow()
  })

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: API_PATH,
    handler(req, res) {
      if (req.method !== 'GET') {
        res.writeHead(405, { allow: 'GET', 'content-type': 'application/json; charset=utf-8' })
        res.end(JSON.stringify({ error: 'method not allowed' }))
        return
      }
      const body = JSON.stringify(state.snapshot())
      res.writeHead(200, {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
        'content-length': Buffer.byteLength(body),
      })
      res.end(body)
    },
  }), 'usage-monitor: /api/usage-monitor route')

  ctx.effect(() => () => {
    state.dispose()
  }, 'usage-monitor: persist on dispose')

  return state
}

export { UsageMonitorState }
