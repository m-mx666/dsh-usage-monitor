import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const { UsageMonitorState } = await import('../lib/index.js')

function freshState() {
  const home = mkdtempSync(join(tmpdir(), 'dsh-usage-monitor-'))
  process.env.DSH_HOME = home
  const state = new UsageMonitorState({ logger: { warn() {} } })
  return { home, state }
}

function session(id, events = []) {
  return { id, events }
}

test('folds usage samples once per turn/step and splits by model/day', () => {
  const { home, state } = freshState()
  const events = [
    { seq: 0, time: Date.UTC(2026, 7, 10, 10, 0, 0), type: 'request/header', data: { header: { config: { model: 'deepseek-chat' } } } },
    { seq: 1, time: Date.UTC(2026, 7, 10, 10, 0, 1), type: 'assistant/chunk', data: { turn: 1, step: 1, chunk: { type: 'usage', usage: { inputTokens: 100, outputTokens: 50 } } } },
    { seq: 2, time: Date.UTC(2026, 7, 10, 10, 0, 2), type: 'assistant/message', data: { turn: 1, step: 1, usage: { inputTokens: 110, outputTokens: 60 } } },
    { seq: 3, time: Date.UTC(2026, 7, 11, 9, 0, 0), type: 'request/header', data: { header: { config: { model: 'deepseek-reasoner' } } } },
    { seq: 4, time: Date.UTC(2026, 7, 11, 9, 0, 1), type: 'assistant/message', data: { turn: 1, step: 2, usage: { inputTokens: 20, outputTokens: 10, cacheReadTokens: 5, cacheWriteTokens: 2 } } },
  ]
  const live = session('s1', events)
  state.adopt(live)

  const day1 = state.store.days['2026-08-10']
  const day2 = state.store.days['2026-08-11']
  assert.equal(day1.tokens, 170)
  assert.equal(day1.samples, 1)
  assert.equal(day1.models['deepseek-chat'].tokens, 170)
  assert.equal(day2.tokens, 37)
  assert.equal(day2.models['deepseek-reasoner'].tokens, 37)
  assert.equal(state.store.watermarks.s1.cursor, 5)
  rmSync(home, { recursive: true, force: true })
})

test('persists and resumes without double counting', () => {
  const { home, state } = freshState()
  const events = [
    { seq: 0, time: Date.UTC(2026, 7, 10, 10, 0, 0), type: 'request/header', data: { header: { config: { model: 'deepseek-chat' } } } },
    { seq: 1, time: Date.UTC(2026, 7, 10, 10, 0, 1), type: 'assistant/message', data: { turn: 1, step: 1, usage: { inputTokens: 100, outputTokens: 50 } } },
  ]
  const live = session('s1', events)
  state.adopt(live)
  state.persistNow()

  const reloaded = new UsageMonitorState({ logger: { warn() {} } })
  reloaded.adopt(live)
  assert.equal(reloaded.store.days['2026-08-10'].tokens, 150)

  // The final usage for the same turn/step replaces the earlier sample.
  events.push({ seq: 2, time: Date.UTC(2026, 7, 10, 10, 0, 2), type: 'assistant/message', data: { turn: 1, step: 1, usage: { inputTokens: 120, outputTokens: 60 } } })
  reloaded.fold(live)
  assert.equal(reloaded.store.days['2026-08-10'].tokens, 180)
  rmSync(home, { recursive: true, force: true })
})

test('an empty persisted history starts fresh', () => {
  const { home, state } = freshState()
  assert.deepEqual(state.store.days, {})
  assert.deepEqual(state.store.watermarks, {})
  rmSync(home, { recursive: true, force: true })
})

test('skips inherited fork-seed usage in subagent sessions', () => {
  const { home, state } = freshState()
  const seedUsage = {
    seq: 0,
    time: Date.UTC(2026, 7, 10, 10, 0, 0),
    type: 'assistant/message',
    data: { turn: 1, step: 1, usage: { inputTokens: 999, outputTokens: 999 } },
  }
  const childHeader = {
    seq: 1,
    time: Date.UTC(2026, 7, 11, 9, 0, 0),
    type: 'request/header',
    data: { header: { config: { model: 'deepseek-chat' } } },
  }
  const childUsage = {
    seq: 2,
    time: Date.UTC(2026, 7, 11, 9, 0, 1),
    type: 'assistant/message',
    data: { turn: 2, step: 1, usage: { inputTokens: 20, outputTokens: 10 } },
  }
  const live = session('child', [seedUsage, childHeader, childUsage])
  live.header = {
    id: 'child',
    version: 0,
    createdAt: Date.UTC(2026, 7, 11, 8, 59, 0),
    origin: 'subagent',
    delegationDepth: 1,
    seedLength: 1,
  }
  state.adopt(live)

  assert.equal(state.store.days['2026-08-10'], undefined)
  assert.equal(state.store.days['2026-08-11'].tokens, 30)
  rmSync(home, { recursive: true, force: true })
})
