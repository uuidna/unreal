// realize — how fast Unreal is real. Constructor µs; movie walk is fourteen ticks.
// Desk wiring. Numbers and addresses. Hardware QPU lane stays empty.
import { VE_FACES, qpuSeatOf } from './hologram.js'
import { QPU_LIVE_MS } from './live.js'
import { UNREAL_PLUGINS, qpuUnrealEngineHolds, qpuUnrealEngineOf } from './unreal.js'

const usOf = (ms: number): number => (ms < 0 ? 0 : ms * 1000)

const median = (xs: number[]): number => {
  const a = xs.slice().sort((x, y) => x - y)
  return a[a.length >> 1] ?? 0
}

/** Occupancy of the recognition: holds ⇒ Unreal is real. First face is already on screen at t=0. */
export const qpuUnrealRealizeOf = (rounds = 8) => {
  const n = rounds < 1 ? 1 : rounds
  const samples: number[] = []
  let holds = false
  for (let i = 0; i < n; i++) {
    const t0 = performance.now()
    holds = qpuUnrealEngineHolds()
    samples.push(usOf(performance.now() - t0))
  }
  const engine = qpuUnrealEngineOf()
  const tickMs = QPU_LIVE_MS
  const faces = VE_FACES
  const sorted = samples.slice().sort((x, y) => x - y)
  return {
    real: holds && engine.holds,
    holds: holds && engine.holds,
    product: engine.product,
    seat: qpuSeatOf().seat,
    href: engine.streaming.href,
    constructor: {
      minUs: sorted[0] ?? 0,
      medianUs: median(samples),
      maxUs: sorted[sorted.length - 1] ?? 0,
      rounds: n,
    },
    movie: {
      tickMs,
      faces,
      firstFaceMs: 0,
      fullWalkMs: tickMs * faces,
    },
    plugins: engine.plugins.map((p) => ({
      name: p.name,
      face: p.face,
      atMs: p.face * tickMs,
    })),
    kinds: UNREAL_PLUGINS.length,
  }
}

export const qpuUnrealRealizeHolds = (r = qpuUnrealRealizeOf(2)): boolean =>
  r.real === true &&
  r.holds === true &&
  r.seat === 'empty' &&
  r.movie.faces === VE_FACES &&
  r.movie.fullWalkMs === QPU_LIVE_MS * VE_FACES &&
  r.movie.firstFaceMs === 0 &&
  r.plugins.length === VE_FACES &&
  r.plugins[0]!.atMs === 0 &&
  r.constructor.medianUs >= 0 &&
  r.constructor.rounds >= 1 &&
  new URL(r.href).protocol === 'https:'
