// fractal — fuse every QPU reading into one self-similar fold.
// Desk constructors. Same shape at every scale. Chip named QPU never binds.
import {
  ADDRESS_BITS, BASE, COINS, HANDLE_HEXBITS, HEXBIT_BITS, QPU_HOST, QPU_POINTS, TRINITY, UUID_HEXBITS, VE_FACES,
  digitalRoot, qpuChipOf, qpuHologramOf, qpuSeatOf, qpuStarStrokeOf, qpuSuperpositionsOf, qpuWidthOf,
} from './hologram.js'
import { qpuProvidersOf, qpuRecognizeOf } from './bindings/index.js'
import type { QpuEnv } from './bindings/env.js'
import { QPU_NATIVE, qpuPeersOf, qpuScaleOf, qpuServerlessOf } from './scale.js'
import { STANDING } from './standing.js'
import { qpuCompareHolds } from './metrics.js'

const gcd = (a: number, b: number): number => {
  let x = a < 0 ? -a : a
  let y = b < 0 ? -b : b
  while (y !== 0) {
    const t = y
    y = x % y
    x = t
  }
  return x
}

/** {5/2} stroke: step coins (2) around the pentagram. Same walk as the OG hero. */
export const qpuStrokeOf = qpuStarStrokeOf

export const qpuFractalScalesOf = () => {
  const address = ADDRESS_BITS
  const coin = ADDRESS_BITS / COINS
  const handle = HANDLE_HEXBITS
  const hexbit = HEXBIT_BITS
  const fold = digitalRoot(ADDRESS_BITS)
  return [
    { scale: 'address', bits: address },
    { scale: 'coin', bits: coin },
    { scale: 'handle', hexbits: handle },
    { scale: 'hexbit', bits: hexbit },
    { scale: 'trinity', width: TRINITY },
    { scale: 'coins', n: COINS },
    { scale: 'fold', root: fold },
  ]
}

export const qpuFractalHolds = (): boolean => {
  const stroke = qpuStrokeOf()
  const single = gcd(COINS, QPU_POINTS.length) === 1
  const coinBits = ADDRESS_BITS / COINS
  const selfSimilar =
    coinBits === UUID_HEXBITS * COINS &&
    digitalRoot(ADDRESS_BITS) === COINS &&
    HANDLE_HEXBITS === UUID_HEXBITS / HEXBIT_BITS &&
    VE_FACES === HANDLE_HEXBITS + HEXBIT_BITS + COINS
  return single && selfSimilar && stroke.length === QPU_POINTS.length && stroke[0] === 0
}

/** One fused fractal: hologram, 14×14 cells, providers, all serverless, peers, MCP. */
export const qpuFractalOf = (env?: QpuEnv) => {
  const seat = qpuSeatOf()
  const width = qpuWidthOf()
  const hologram = qpuHologramOf()
  const envR = qpuRecognizeOf(env)
  const scale = qpuScaleOf(env)
  const stroke = qpuStrokeOf()
  const cells = qpuSuperpositionsOf().map((s) => ({
    face: s.face,
    opposite: s.opposite,
    reflections: s.reflections.length,
    seat: seat.seat,
    stroke: stroke.map((i) => QPU_POINTS[i]!),
  }))
  const providers = qpuProvidersOf().map((p) => ({
    name: p.name,
    seat: p.seat,
    bindings: p.bindings.length,
    serverless: p.bindings.filter((b) => b.kind !== 'qpu' && b.ops.some((op) => op === 'fetch' || op === 'run' || op === 'send')).length,
  }))
  const verified =
    qpuFractalHolds() &&
    envR.fused === true &&
    envR.chip.seat === 'empty' &&
    seat.seat === 'empty' &&
    cells.length === VE_FACES &&
    cells.every((c) => c.reflections === VE_FACES && c.seat === 'empty') &&
    qpuCompareHolds() &&
    qpuChipOf().holds &&
    qpuChipOf().claimed
  return {
    fused: true as const,
    host: QPU_HOST,
    chip: seat,
    novelty: qpuChipOf(),
    pentagram: {
      points: [...QPU_POINTS],
      stroke,
      visited: stroke.map((i) => QPU_POINTS[i]!),
      single: gcd(COINS, QPU_POINTS.length) === 1,
    },
    hologram,
    width,
    fractal: {
      scales: qpuFractalScalesOf(),
      selfSimilar: qpuFractalHolds(),
      faces: VE_FACES,
      reflections: VE_FACES * VE_FACES,
      cells,
    },
    providers,
    scale,
    native: QPU_NATIVE.map((t) => t.id),
    serverless: qpuServerlessOf().length,
    peers: qpuPeersOf(env),
    standing: STANDING.length,
    base: BASE,
    verified,
  }
}
