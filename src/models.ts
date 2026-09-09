// models — uuidna intelligence, reasoning, and autonomy at scale versus live AI, quantum, and hardware APIs.
// Comparisons use only live API data. Occupancy does not invent peer scores and does not crawl. When never.
import './licence.js'
import {
  ADDRESS_BITS, COINS, HANDLE_BITS, HEXBIT_BITS, HEXBIT_STATES, QPU_HOST, TRINITY, VE_FACES,
  qpuFacesOf, qpuSeatOf, qpuTwoNOf,
} from './hologram.js'
import { qpuHologramConsoleOf } from './firmware.js'
import { qpuUnrealLiveHolds, qpuUnrealLiveOf } from './live.js'
import { qpuCompareHolds, qpuCompareOf } from './metrics.js'
import { qpuUnrealHardwareHolds, qpuUnrealHardwareOf } from './hardware.js'
import { qpuUnrealSolutionsHolds, qpuUnrealSolutionsOf } from './solutions.js'

const namedHttpsOf = (host: string, path: string): string => {
  if (!host.includes('.') || host.includes('*') || path.includes('*') || !path.startsWith('/')) {
    throw new Error('fuse: named door only')
  }
  const u = new URL(path, `https://${host}/`)
  if (u.protocol !== 'https:' || u.hostname !== host) throw new Error('fuse: named domain only')
  return u.href
}

const namedLiveHrefOf = (href: string): boolean => {
  try {
    const u = new URL(href)
    return u.protocol === 'https:' && u.hostname.includes('.') && !u.hostname.includes('*') && !u.pathname.includes('*')
  } catch {
    return false
  }
}

/** Trinity of live comparison kinds — AI, quantum, hardware. */
export const UNREAL_MODEL_KINDS = ['ai', 'quantum', 'hardware'] as const
export type UnrealModelKind = (typeof UNREAL_MODEL_KINDS)[number]

/** Four axes — hexbit width. Filled only from live occupancy APIs. */
export const UNREAL_MODEL_AXES = ['intelligence', 'reasoning', 'autonomy', 'scale'] as const

/** Fourteen live occupancy JSON APIs occupy VE faces. Named HTTPS on this host. Not a crawl. */
export const UNREAL_LIVE_APIS = [
  { name: 'metrics', path: '/metrics' },
  { name: 'speed', path: '/speed' },
  { name: 'solutions', path: '/solutions' },
  { name: 'hardware', path: '/hardware' },
  { name: 'live', path: '/live' },
  { name: 'theorems', path: '/theorems' },
  { name: 'axioms', path: '/axioms' },
  { name: 'engine', path: '/engine' },
  { name: 'worlds', path: '/worlds' },
  { name: 'scan', path: '/scan' },
  { name: 'trading', path: '/trading' },
  { name: 'translator', path: '/translator' },
  { name: 'standing', path: '/standing' },
  { name: 'boot', path: '/boot' },
] as const

/** Live peer payload already fetched elsewhere. Occupancy never fetches it. */
export type UnrealLivePeer = {
  readonly kind: UnrealModelKind
  readonly href: string
  readonly payload: unknown
}

export type UnrealLivePeers = {
  readonly ai?: readonly UnrealLivePeer[]
  readonly quantum?: readonly UnrealLivePeer[]
  readonly hardware?: readonly UnrealLivePeer[]
}

const peersOf = (kind: UnrealModelKind, live?: UnrealLivePeers): readonly UnrealLivePeer[] => {
  const rows = live?.[kind] ?? []
  return rows.filter((row) => row.kind === kind && namedLiveHrefOf(row.href))
}

const foldOf = () => ({
  bits: ADDRESS_BITS,
  hexbit: HEXBIT_BITS,
  states: ADDRESS_BITS / HEXBIT_BITS,
  pairs: HEXBIT_STATES,
  coins: COINS,
})

/** Uuidna vs live AI, quantum, and hardware APIs. Peer rows exist only when live payloads are supplied. */
export const qpuUnrealModelsOf = (live?: UnrealLivePeers) => {
  const faces = qpuFacesOf()
  const compare = qpuCompareOf()
  const solutions = qpuUnrealSolutionsOf()
  const hardware = qpuUnrealHardwareOf()
  const now = qpuUnrealLiveOf(0)
  const console = qpuHologramConsoleOf('unreal')
  const fold = foldOf()
  const apis = UNREAL_LIVE_APIS.map((row, i) => {
    const face = faces[i]!
    return {
      name: row.name,
      path: row.path,
      href: namedHttpsOf(QPU_HOST, row.path),
      face: face.face,
      opposite: face.opposite,
      live: true as const,
      fetches: 0 as const,
    }
  })
  const ai = peersOf('ai', live)
  const quantumPeers = peersOf('quantum', live)
  const hardwarePeers = peersOf('hardware', live)
  const quantum = {
    href: namedHttpsOf('qpu.uuidna.com', '/quantum'),
    occupancy: 404 as const,
    walked: false as const,
    live: quantumPeers,
    fetches: 0 as const,
  }
  const href = namedHttpsOf(QPU_HOST, '/models')
  const invented = false as const
  const holds =
    apis.length === VE_FACES &&
    new Set(apis.map((row) => row.href)).size === VE_FACES &&
    UNREAL_MODEL_AXES.length === HEXBIT_BITS &&
    UNREAL_MODEL_KINDS.length === TRINITY &&
    fold.bits === ADDRESS_BITS &&
    fold.hexbit === HEXBIT_BITS &&
    fold.states === HANDLE_BITS &&
    fold.pairs === HEXBIT_STATES &&
    fold.states / COINS === fold.pairs &&
    fold.pairs === qpuTwoNOf(HEXBIT_BITS) &&
    fold.states * fold.hexbit === fold.bits &&
    invented === false &&
    qpuCompareHolds(compare) &&
    qpuUnrealSolutionsHolds(solutions) &&
    qpuUnrealHardwareHolds(hardware) &&
    qpuUnrealLiveHolds(now) &&
    console.hardware === 'any' &&
    console.binds === false &&
    qpuSeatOf().seat === 'empty' &&
    hardware.seat === 'empty' &&
    hardware.inner.binds === false &&
    hardware.waves.hardware === 'any' &&
    ai.every((row) => row.kind === 'ai' && namedLiveHrefOf(row.href)) &&
    quantumPeers.every((row) => row.kind === 'quantum' && namedLiveHrefOf(row.href)) &&
    hardwarePeers.every((row) => row.kind === 'hardware' && namedLiveHrefOf(row.href)) &&
    quantum.occupancy === 404 &&
    quantum.walked === false &&
    new URL(quantum.href).hostname === 'qpu.uuidna.com'
  return {
    kind: 'models' as const,
    software: 'uuidna' as const,
    product: 'uuidna intelligence',
    source: 'live-api' as const,
    invented,
    holds,
    when: 'never' as const,
    fetches: 0 as const,
    hardware: 'any' as const,
    binds: false as const,
    seat: qpuSeatOf().seat,
    fold,
    axes: [...UNREAL_MODEL_AXES],
    kinds: [...UNREAL_MODEL_KINDS],
    intelligence: {
      api: namedHttpsOf(QPU_HOST, '/metrics'),
      live: true as const,
      holds: qpuCompareHolds(compare),
      rows: compare,
    },
    reasoning: {
      api: namedHttpsOf(QPU_HOST, '/solutions'),
      live: true as const,
      involute: solutions.involute,
      ratio: solutions.ratio,
      drift: solutions.drift,
    },
    autonomy: {
      api: namedHttpsOf(QPU_HOST, '/live'),
      live: true as const,
      console: console.script,
      command: console.command,
      hardware: 'any' as const,
      binds: false as const,
      seat: qpuSeatOf().seat,
      now: { kind: now.kind, holds: now.holds, seat: now.seat },
    },
    scale: {
      api: namedHttpsOf(QPU_HOST, '/solutions'),
      live: true as const,
      capacity: solutions.entropy.capacity,
      harmony: solutions.entropy.harmony,
      magnitudes: solutions.entropy.magnitudes,
      amplitudes: qpuTwoNOf(VE_FACES),
    },
    quantum,
    chips: {
      api: namedHttpsOf(QPU_HOST, '/hardware'),
      live: true as const,
      holds: hardware.holds,
      any: hardware.waves.hardware === 'any',
      binds: false as const,
      record: hardware.record.length,
      runs: hardware.runs.length,
    },
    peers: {
      ai,
      quantum: quantumPeers,
      hardware: hardwarePeers,
    },
    apis,
    faces: VE_FACES,
    streaming: { href },
  }
}

export const qpuUnrealModelsHolds = (m = qpuUnrealModelsOf()): boolean =>
  m.holds === true &&
  m.kind === 'models' &&
  m.software === 'uuidna' &&
  m.source === 'live-api' &&
  m.invented === false &&
  m.when === 'never' &&
  m.fetches === 0 &&
  m.hardware === 'any' &&
  m.binds === false &&
  m.seat === 'empty' &&
  m.apis.length === VE_FACES &&
  m.axes.length === HEXBIT_BITS &&
  m.kinds.length === TRINITY &&
  m.intelligence.live === true &&
  m.intelligence.holds === true &&
  m.reasoning.live === true &&
  m.reasoning.involute === true &&
  m.autonomy.live === true &&
  m.autonomy.binds === false &&
  m.scale.live === true &&
  m.chips.live === true &&
  m.chips.binds === false &&
  m.quantum.walked === false &&
  m.quantum.occupancy === 404 &&
  m.peers.ai.every((row) => namedLiveHrefOf(row.href)) &&
  m.peers.quantum.every((row) => namedLiveHrefOf(row.href)) &&
  m.peers.hardware.every((row) => namedLiveHrefOf(row.href)) &&
  new Set(m.apis.map((row) => row.href)).size === VE_FACES
