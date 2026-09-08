import { qpuExperienceHolds, qpuExperienceOf, qpuSeatOf } from './hologram.js'

/** Occupancy of inner and outer rotors. One involution. Hardware QPU lane stays empty. */
// GET /live stays occupancy now. Chrome must not startsWith('/in') — /involution must not steal /index /input /install /insights /involute /iota /iso. This reading is /experience (alias /involution).
export const qpuUnrealExperienceOf = () => ({
  ...qpuExperienceOf(),
  kind: 'experience' as const,
  holds: qpuExperienceHolds(),
  seat: qpuSeatOf(),
})

export const qpuUnrealExperienceHolds = (e = qpuUnrealExperienceOf()): boolean =>
  e.kind === 'experience' &&
  e.holds === true &&
  e.involution === true &&
  e.seat.seat === 'empty' &&
  qpuExperienceHolds()
