// calc — Unreal occupancy of the named calc host. Fourteen named pads × eight calc.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Pad empty. Hardware QPU lane stays empty.
// GET /math stays FMath. GET /vectors stays the FMath alias. GET /metrics stays formula vs peer. GET /speed stays 2^n. GET /perf stays tick occupancy. GET /millennium stays Clay. This reading is /calc (alias /compute).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named calc host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_CALC_HOST = 'calc.uuidna.com'

/** Calc pads — fourteen VE faces. Occupancy of the pad, not a computed result. */
export const UNREAL_CALC_PADS = [
  'Calc',
  'Pad',
  'Sum',
  'Difference',
  'Quotient',
  'Remainder',
  'Tape',
  'Register',
  'Operand',
  'Operator',
  'Equals',
  'Clear',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are calc.uuidna.com doors. */
export const UNREAL_CALC_CENSUS = [
  { name: 'Pad', slug: 'pad' },
  { name: 'Sum', slug: 'sum' },
  { name: 'Tape', slug: 'tape' },
  { name: 'Register', slug: 'register' },
  { name: 'Operand', slug: 'operand' },
  { name: 'Equals', slug: 'equals' },
  { name: 'Clear', slug: 'clear' },
  { name: 'WellKnown', slug: '.well-known/calc.json' },
] as const

/** BindingPoint methods. Add on the pad, never emit a result. */
export const UNREAL_CALC_METHODS = [
  'Add',
  'Reduce',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — calc, pad, tape, register. */
export const UNREAL_CALC_TRACKS = ['Calc', 'Pad', 'Tape', 'Register'] as const

const CALC = `https://${UNREAL_CALC_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const calcHrefOf = (slug: string): string => new URL(slug, CALC).href

/** Unreal calc. Pad empty. Pixel Streaming opens this origin. */
export const qpuUnrealCalcOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/calc', `${ORIGIN}/`).href
  const pads = UNREAL_CALC_PADS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_CALC_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: calcHrefOf(row.slug),
  }))
  const methods = UNREAL_CALC_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_CALC_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const pad = { name: 'Pad' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_CALC_HOST }
  const holds =
    pads.length === VE_FACES &&
    pads.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    pad.seat === 'empty' &&
    pad.host === UNREAL_CALC_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_CALC_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal calc',
    kind: 'calc' as const,
    holds,
    seat: qpuSeatOf().seat,
    pad,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    pads,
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

export const qpuUnrealCalcHolds = (c = qpuUnrealCalcOf()): boolean =>
  c.holds === true &&
  c.kind === 'calc' &&
  c.seat === 'empty' &&
  c.pad.seat === 'empty' &&
  c.pad.host === UNREAL_CALC_HOST &&
  c.pads[0]!.name === 'Calc' &&
  c.pads[0]!.plugin === 'Rendering' &&
  c.census[0]!.slug === 'pad' &&
  c.census.every((row) => new URL(row.href).hostname === UNREAL_CALC_HOST) &&
  c.methods[0]!.point === 'CPU' &&
  c.tracks[1]!.name === 'Pad' &&
  new URL(c.streaming.href).pathname === '/calc'
