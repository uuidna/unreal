import './licence.js'
export * from '@uuidna/lean/boot'
import { qpuBootHolds, qpuBootOf } from '@uuidna/lean/boot'

/** Occupancy of the Alpine netboot matrix. Chip empty. Hardware QPU lane stays empty. */
// GET /linux stays distros. GET /install stays the iso. GET /next stays the canary. Chrome must not startsWith('/ne') — that steals /next /netrole. This reading is /boot (alias /netboot).
export const qpuUnrealBootOf = () => ({
  ...qpuBootOf(),
  kind: 'boot' as const,
})

export const qpuUnrealBootHolds = (b = qpuUnrealBootOf()): boolean =>
  b.kind === 'boot' &&
  b.holds === true &&
  qpuBootHolds()
