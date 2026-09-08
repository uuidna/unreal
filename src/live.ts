// live — occupancy now. Build tables stay; this snapshot recomputes on every tick.
// Desk wiring. Numbers and addresses. Hardware QPU lane stays empty.
import { VE_FACES, qpuHologramOf, qpuSeatOf, qpuStarStrokeOf } from './hologram.js'
import { qpuCompareHolds, qpuCompareOf, qpuSpeedOf } from './metrics.js'
import { UNREAL_PLUGINS } from './unreal.js'

export const QPU_LIVE_MS = 1000

export const qpuLiveKOf = (at: number): number => {
  const t = at < 0 ? 0 : at
  return (Math.floor(t / QPU_LIVE_MS) % VE_FACES + VE_FACES) % VE_FACES
}

/** One imprint line: compare row × speed rung at this tick. */
export const qpuLiveMessageOf = (at = 0): string => {
  const k = qpuLiveKOf(at)
  const compare = qpuCompareOf()
  const speed = qpuSpeedOf(1)
  const row = compare[k % compare.length]!
  const rung = speed[k % speed.length]!
  const holds = qpuCompareHolds(compare)
  const plugin = UNREAL_PLUGINS[k] ?? UNREAL_PLUGINS[0]
  return `Unreal ${plugin} · ${row.name} ${row.value}=${row.peer} · ${rung.name} 2^${rung.n} ${rung.medianUs}µs · ${holds ? 'real' : 'drift'}`
}

export const qpuLiveOf = (at = 0) => {
  const compare = qpuCompareOf()
  const speed = qpuSpeedOf(1)
  const k = qpuLiveKOf(at)
  const holds = qpuCompareHolds(compare)
  return {
    at,
    k,
    holds,
    seat: qpuSeatOf().seat,
    stroke: qpuStarStrokeOf(),
    hologram: qpuHologramOf(),
    message: qpuLiveMessageOf(at),
    compare: compare.map((r) => ({ name: r.name, value: r.value, peer: r.peer })),
    speed: speed.map((s) => ({
      name: s.name,
      n: s.n,
      amplitudes: s.amplitudes,
      medianUs: s.medianUs,
      walked: s.walked,
    })),
    walked: speed.every((s) => s.walked),
    faces: VE_FACES,
  }
}

export const qpuLiveHolds = (live = qpuLiveOf(0)): boolean =>
  live.holds &&
  live.seat === 'empty' &&
  live.walked &&
  live.faces === VE_FACES &&
  live.compare.length > 0 &&
  live.speed.length > 0
