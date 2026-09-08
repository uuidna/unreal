// critics — Unreal occupancy of critic training. Fourteen named critics × eight live theorem tiles.
// Desk wiring. Numbers and addresses. Bench empty. Hardware QPU lane stays empty.
// GET /quality stays presets. GET /insights stays Insights. GET /cited stays theorems. Never startsWith /re for /reviews.
// Critics train on uuidna from refuted and refused leads. This worker occupies the bench; it does not mint keys.
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import { STANDING, THEOREM_HOST } from './standing.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'
import { QPU_GATE_NAMES, qpuLocksHolds, qpuLocksOf } from './locks.js'

/** Critic roles — fourteen VE faces. Same names as the QPU gate involutions they train. */
export const UNREAL_CRITIC_ROLES = QPU_GATE_NAMES

/** Kernel census — eight handle tiles. Slugs are live uuidna.com/theorem paths. */
export const UNREAL_CRITIC_CENSUS = [
  { name: 'Coverage', slug: 'hardware_coverage_is_not_correctness_coverage' },
  { name: 'Width', slug: 'width_is_the_binding_point_0' },
  { name: 'Name', slug: 'naming_the_binding_point_is_total' },
  { name: 'Overstate', slug: 'one_point_can_only_overstate_0' },
  { name: 'Buy', slug: 'buying_the_point_that_does_not_bind_buys_nothing' },
  { name: 'Faces', slug: 've_fourteen_faces' },
  { name: 'Payload', slug: 'payload_aligns_where_the_name_does_not' },
  { name: 'Qubit', slug: 'n_qubit_dimension' },
] as const

/** BindingPoint methods. Score the sheet, never taste a work. */
export const UNREAL_CRITIC_METHODS = [
  'Score',
  'Drain',
  'Cite',
  'Fold',
  'Bind',
] as const

/** Inner tetra — refute, refuse, witness, receipt. */
export const UNREAL_CRITIC_TRACKS = ['Refute', 'Refuse', 'Witness', 'Receipt'] as const

const ORIGIN = `https://${QPU_HOST}`
const KERNEL = `${THEOREM_HOST}/`
const theoremHrefOf = (slug: string): string => new URL(slug, KERNEL).href

/** qpuUnrealCriticsOf() → occupancy. Cites hardware_coverage_is_not_correctness_coverage, ve_fourteen_faces, naming_the_binding_point_is_total. Bench empty. */
export const qpuUnrealCriticsOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/critics', `${ORIGIN}/`).href
  const standingKeys = new Set(STANDING.map((s) => s.key))
  const roles = UNREAL_CRITIC_ROLES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_CRITIC_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: theoremHrefOf(row.slug),
  }))
  const methods = UNREAL_CRITIC_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_CRITIC_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const bench = { name: 'Bench' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const gates = qpuLocksOf()
  const train = gates.train.map((row, i) => ({
    role: UNREAL_CRITIC_ROLES[i]!,
    inner: row.inner,
    outer: row.outer,
    face: row.face,
    opposite: row.opposite,
    by: row.by,
    involution: row.involution,
  }))
  const holds =
    roles.length === VE_FACES &&
    roles.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    bench.seat === 'empty' &&
    roles.length === UNREAL_CRITIC_ROLES.length &&
    train.length === VE_FACES &&
    train.every((row) => row.involution && row.by === 'QPU') &&
    qpuLocksHolds(gates) &&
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
    product: 'Unreal critics',
    kind: 'critics' as const,
    holds,
    seat: qpuSeatOf().seat,
    bench,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    roles,
    train,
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

export const qpuUnrealCriticsHolds = (c = qpuUnrealCriticsOf()): boolean =>
  c.holds === true &&
  c.kind === 'critics' &&
  c.seat === 'empty' &&
  c.bench.seat === 'empty' &&
  c.roles[0]!.name === 'Honesty' &&
  c.roles[0]!.plugin === 'Rendering' &&
  c.census[0]!.slug === 'hardware_coverage_is_not_correctness_coverage' &&
  c.methods[0]!.point === 'CPU' &&
  c.tracks[0]!.name === 'Refute' &&
  c.train[0]!.involution === true &&
  c.train[0]!.role === 'Honesty' &&
  new URL(c.streaming.href).pathname === '/critics'
