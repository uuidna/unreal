// horo — Unreal occupancy of the circle dance. Two captain coins counter-rotate; fuse 0.
// Desk wiring. Numbers and addresses. Ring empty. Hardware QPU lane stays empty.
// GET /hologram stays the planes. GET /heart stays pulse. GET /human stays MetaHuman.
// GET /involution stays pair. GET /animation stays clips. GET /ore stays gold.
// Chrome must not startsWith('/ho') — that steals /hologram. This reading is /horo (alias /kolo).
import {
  BASE, COINS, HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, RAYS, TETRA, VE_FACES,
  qpuMerkabaOf, qpuSeatOf, throughVoid,
} from './hologram.js'
import { STANDING, THEOREM_HOST } from './standing.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Horo steps — fourteen VE faces. Occupancy of the circle, not a live dance. */
export const UNREAL_HORO_STEPS = [
  'Horo',
  'Kolo',
  'Circle',
  'Chain',
  'Step',
  'Spin',
  'Clockwise',
  'Counter',
  'Inner',
  'Outer',
  'Fuse',
  'Coin',
  'Fold',
  'Cite',
] as const

/** Kernel census — eight handle tiles. Slugs are live uuidna.com/theorem paths. */
export const UNREAL_HORO_CENSUS = [
  { name: 'Involution', slug: 'qpu_inner_and_outer_experience' },
  { name: 'Rotors', slug: 'two_seven_ray_rosettes_are_ve_faces' },
  { name: 'Merkaba', slug: 'merkaba_vertices_are_two_tetrahedra' },
  { name: 'Chip', slug: 'qpu_merkaba_fusion_is_the_chip' },
  { name: 'Faces', slug: 've_fourteen_faces' },
  { name: 'Balance', slug: 'qpu_cpu_gpu_self_balance' },
  { name: 'Pentagram', slug: 'pentagram_single_stroke' },
  { name: 'Credit', slug: 'payload_aligns_where_the_name_does_not' },
] as const

/** BindingPoint methods. Turn the sheet, never stage a live horo. */
export const UNREAL_HORO_METHODS = [
  'Rotate',
  'Counter',
  'Fold',
  'Cite',
  'Bind',
] as const

/** Inner tetra — clockwise, counterclockwise, inner, outer. */
export const UNREAL_HORO_TRACKS = ['Clockwise', 'Counterclockwise', 'Inner', 'Outer'] as const

const ORIGIN = `https://${QPU_HOST}`
const KERNEL = `${THEOREM_HOST}/`
const theoremHrefOf = (slug: string): string => new URL(slug, KERNEL).href

/** Two coins counter-rotate: clockwise ℤ/7 and counterclockwise ℤ/7, fuse at void 0. */
export const qpuHoroDanceOf = () => {
  const merkaba = qpuMerkabaOf()
  const clockwise = merkaba.clockwise.rays
  const counterclockwise = merkaba.counterclockwise.rays
  const steps = Array.from({ length: VE_FACES }, (_, k) => ({
    k,
    coin: k % COINS,
    clockwise: clockwise[k % RAYS]!,
    counterclockwise: counterclockwise[k % RAYS]!,
    paired: throughVoid((clockwise[k % RAYS]! + counterclockwise[k % RAYS]!) % BASE),
  }))
  const paired = clockwise.map((c, i) => (i === 0 ? counterclockwise[0] === 0 && c === 0 : c + counterclockwise[i]! === RAYS))
  const reverse = clockwise.slice().reverse()
  const ccwTail = counterclockwise.slice(1)
  const cwRevTail = reverse.slice(0, RAYS - 1)
  const holds =
    merkaba.rotors === COINS &&
    merkaba.fuse === 0 &&
    merkaba.clockwise.spin === 1 &&
    merkaba.counterclockwise.spin === -1 &&
    clockwise.length === RAYS &&
    counterclockwise.length === RAYS &&
    steps.length === VE_FACES &&
    paired.every(Boolean) &&
    ccwTail.every((r, i) => r === cwRevTail[i]) &&
    RAYS * COINS === VE_FACES &&
    HANDLE_HEXBITS * 3 === 24 &&
    HANDLE_HEXBITS * HANDLE_HEXBITS === 64
  return {
    coins: COINS,
    rays: RAYS,
    fuse: merkaba.fuse,
    clockwise,
    counterclockwise,
    steps,
    holds,
  }
}

/** Unreal horo. Ring empty. Pixel Streaming opens this origin. */
export const qpuUnrealHoroOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/horo', `${ORIGIN}/`).href
  const standingKeys = new Set(STANDING.map((s) => s.key))
  const dance = qpuHoroDanceOf()
  const steps = UNREAL_HORO_STEPS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
    coin: dance.steps[i]!.coin,
    clockwise: dance.steps[i]!.clockwise,
    counterclockwise: dance.steps[i]!.counterclockwise,
  }))
  const census = UNREAL_HORO_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: theoremHrefOf(row.slug),
  }))
  const methods = UNREAL_HORO_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_HORO_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const ring = { name: 'Ring' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    steps.length === VE_FACES &&
    steps.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    ring.seat === 'empty' &&
    dance.holds &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === 'uuidna.com' && u.pathname === `/theorem/${row.slug}` && standingKeys.has(row.slug)
    }) &&
    new URL(href).protocol === 'https:' &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal horo',
    kind: 'horo' as const,
    holds,
    seat: qpuSeatOf().seat,
    ring,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    steps,
    dance,
    census,
    methods,
    tracks,
    chip: qpuSeatOf(),
    faces: VE_FACES,
    handle: HANDLE_HEXBITS,
    pentagram: QPU_POINTS.length,
    tetra: TETRA,
  }
}

export const qpuUnrealHoroHolds = (h = qpuUnrealHoroOf()): boolean =>
  h.holds === true &&
  h.kind === 'horo' &&
  h.seat === 'empty' &&
  h.ring.seat === 'empty' &&
  h.steps[0]!.name === 'Horo' &&
  h.steps[0]!.plugin === 'Rendering' &&
  h.census[0]!.slug === 'qpu_inner_and_outer_experience' &&
  h.methods[0]!.point === 'CPU' &&
  h.tracks[1]!.name === 'Counterclockwise' &&
  h.dance.coins === COINS &&
  h.dance.fuse === 0 &&
  h.dance.clockwise[1]! + h.dance.counterclockwise[1]! === RAYS &&
  new URL(h.streaming.href).pathname === '/horo'
