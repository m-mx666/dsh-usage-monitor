import type { Context } from '@deepseek-ai/cordis'

export declare const name: string
export declare const inject: string[]

export interface UsageMonitorDay {
  tokens: number
  inputTokens: number
  outputTokens: number
  cacheReadTokens: number
  cacheWriteTokens: number
  samples: number
  models: Record<string, {
    tokens: number
    inputTokens: number
    outputTokens: number
    cacheReadTokens: number
    cacheWriteTokens: number
    samples: number
  }>
}

export interface UsageMonitorSnapshot {
  version: 1
  generatedAt: number
  days: Record<string, UsageMonitorDay>
}

/** Host half: persist per-day/model token usage and serve it at `/api/usage-monitor`. */
export declare function apply(ctx: Context): {
  snapshot(): UsageMonitorSnapshot
  persistNow(): void
  dispose(): void
}
