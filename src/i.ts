// i — Unreal occupancy of the named i host. Fourteen named iotas × eight i.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Iota empty. Hardware QPU lane stays empty.
// GET /icons stays glyphs. GET /insights stays Unreal Insights. GET /involution stays inner↔outer. GET /imagine stays frames. GET /i18n stays locales. Chrome must not startsWith('/i') — that steals those doors. This reading is /i (alias /iota).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named i host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_I_HOST = 'i.uuidna.com'

/** I iotas — fourteen VE faces. Occupancy of the iota, not a filled identity. */
export const UNREAL_I_IOTAS = [
  'I',
  'Iota',
  'Self',
  'Eye',
  'Dot',
  'Point',
  'Origin',
  'Axis',
  'Unit',
  'One',
  'Index',
  'Name',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are i.uuidna.com doors. */
export const UNREAL_I_CENSUS = [
  { name: 'Iota', slug: 'iota' },
  { name: 'Self', slug: 'self' },
  { name: 'Eye', slug: 'eye' },
  { name: 'Dot', slug: 'dot' },
  { name: 'Point', slug: 'point' },
  { name: 'Origin', slug: 'origin' },
  { name: 'Unit', slug: 'unit' },
  { name: 'WellKnown', slug: '.well-known/i.json' },
] as const

/** BindingPoint methods. Name the iota, never fill an identity. */
export const UNREAL_I_METHODS = [
  'Name',
  'Tick',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — i, iota, self, eye. */
export const UNREAL_I_TRACKS = ['I', 'Iota', 'Self', 'Eye'] as const

const I = `https://${UNREAL_I_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const iHrefOf = (slug: string): string => new URL(slug, I).href

/** Unreal i. Iota empty. Pixel Streaming opens this origin. */
export const qpuUnrealIOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/i', `${ORIGIN}/`).href
  const iotas = UNREAL_I_IOTAS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_I_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: iHrefOf(row.slug),
  }))
  const methods = UNREAL_I_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_I_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const iota = { name: 'Iota' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_I_HOST }
  const holds =
    iotas.length === VE_FACES &&
    iotas.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    iota.seat === 'empty' &&
    iota.host === UNREAL_I_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_I_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal i',
    kind: 'i' as const,
    holds,
    seat: qpuSeatOf().seat,
    iota,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    iotas,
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

export const qpuUnrealIHolds = (row = qpuUnrealIOf()): boolean =>
  row.holds === true &&
  row.kind === 'i' &&
  row.seat === 'empty' &&
  row.iota.seat === 'empty' &&
  row.iota.host === UNREAL_I_HOST &&
  row.iotas[0]!.name === 'I' &&
  row.iotas[0]!.plugin === 'Rendering' &&
  row.census[0]!.slug === 'iota' &&
  row.census.every((c) => new URL(c.href).hostname === UNREAL_I_HOST) &&
  row.methods[0]!.point === 'CPU' &&
  row.tracks[1]!.name === 'Iota' &&
  new URL(row.streaming.href).pathname === '/i'
