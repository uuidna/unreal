// involute — Unreal occupancy of the named involute host. Fourteen named teeth × eight involute.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Tooth empty. Hardware QPU lane stays empty.
// GET /involution stays inner↔outer fuse 0. GET /pair stays that alias. GET /experience stays the chip rotors. Chrome must not startsWith('/involute') — that steals /involution. This reading is /involute (alias /gear).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named involute host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_INVOLUTE_HOST = 'involute.uuidna.com'

/** Involute teeth — fourteen VE faces. Occupancy of the tooth, not a meshed gear. */
export const UNREAL_INVOLUTE_TEETH = [
  'Involute',
  'Gear',
  'Tooth',
  'Flank',
  'Pitch',
  'Base',
  'Helix',
  'Pressure',
  'Mesh',
  'Rack',
  'Pinion',
  'Scroll',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are involute.uuidna.com doors. */
export const UNREAL_INVOLUTE_CENSUS = [
  { name: 'Gear', slug: 'gear' },
  { name: 'Tooth', slug: 'tooth' },
  { name: 'Flank', slug: 'flank' },
  { name: 'Pitch', slug: 'pitch' },
  { name: 'Helix', slug: 'helix' },
  { name: 'Mesh', slug: 'mesh' },
  { name: 'Rack', slug: 'rack' },
  { name: 'WellKnown', slug: '.well-known/involute.json' },
] as const

/** BindingPoint methods. Mesh the tooth, never cut a gear. */
export const UNREAL_INVOLUTE_METHODS = [
  'Mesh',
  'Pitch',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — involute, gear, tooth, flank. */
export const UNREAL_INVOLUTE_TRACKS = ['Involute', 'Gear', 'Tooth', 'Flank'] as const

const INVOLUTE = `https://${UNREAL_INVOLUTE_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const involuteHrefOf = (slug: string): string => new URL(slug, INVOLUTE).href

/** Unreal involute. Tooth empty. Pixel Streaming opens this origin. */
export const qpuUnrealInvoluteOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/involute', `${ORIGIN}/`).href
  const teeth = UNREAL_INVOLUTE_TEETH.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_INVOLUTE_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: involuteHrefOf(row.slug),
  }))
  const methods = UNREAL_INVOLUTE_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_INVOLUTE_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const tooth = { name: 'Tooth' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_INVOLUTE_HOST }
  const holds =
    teeth.length === VE_FACES &&
    teeth.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    tooth.seat === 'empty' &&
    tooth.host === UNREAL_INVOLUTE_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_INVOLUTE_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal involute',
    kind: 'involute' as const,
    holds,
    seat: qpuSeatOf().seat,
    tooth,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    teeth,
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

export const qpuUnrealInvoluteHolds = (v = qpuUnrealInvoluteOf()): boolean =>
  v.holds === true &&
  v.kind === 'involute' &&
  v.seat === 'empty' &&
  v.tooth.seat === 'empty' &&
  v.tooth.host === UNREAL_INVOLUTE_HOST &&
  v.teeth[0]!.name === 'Involute' &&
  v.teeth[0]!.plugin === 'Rendering' &&
  v.census[0]!.slug === 'gear' &&
  v.census.every((row) => new URL(row.href).hostname === UNREAL_INVOLUTE_HOST) &&
  v.methods[0]!.point === 'CPU' &&
  v.tracks[1]!.name === 'Gear' &&
  new URL(v.streaming.href).pathname === '/involute'
