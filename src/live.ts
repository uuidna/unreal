import './licence.js'
export * from '@uuidna/lean'
import { qpuLiveHolds, qpuLiveOf } from '@uuidna/lean'

/** Occupancy of occupancy now. Capture imprints. Hardware QPU lane stays empty. */
export const qpuUnrealLiveOf = (at = 0) => ({
  ...qpuLiveOf(at),
  kind: 'live' as const,
})

export const qpuUnrealLiveHolds = (live = qpuUnrealLiveOf(0)): boolean =>
  live.kind === 'live' &&
  live.holds === true &&
  live.seat === 'empty' &&
  qpuLiveHolds(live)
