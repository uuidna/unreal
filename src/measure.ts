// measure — Unreal occupancy of the named measure host. Fourteen named gauges × eight measure.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Gauge empty. Hardware QPU lane stays empty.
// GET /metrics stays formula vs peer. GET /speed stays 2^n. GET /perf stays tick occupancy. GET /analyze stays probes. Alias is /gauge, never /meter — startsWith('/meter') steals /metrics. This reading is /measure (alias /gauge).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named measure host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_MEASURE_HOST = 'measure.uuidna.com'

/** Measure gauges — fourteen VE faces. Occupancy of the gauge, not a recorded metric. */
export const UNREAL_MEASURE_GAUGES = [
  'Measure',
  'Gauge',
  'Scale',
  'Unit',
  'Reading',
  'Caliper',
  'Balance',
  'Ruler',
  'Clock',
  'Count',
  'Error',
  'Bound',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are measure.uuidna.com doors. */
export const UNREAL_MEASURE_CENSUS = [
  { name: 'Gauge', slug: 'gauge' },
  { name: 'Scale', slug: 'scale' },
  { name: 'Unit', slug: 'unit' },
  { name: 'Reading', slug: 'reading' },
  { name: 'Caliper', slug: 'caliper' },
  { name: 'Balance', slug: 'balance' },
  { name: 'Bound', slug: 'bound' },
  { name: 'WellKnown', slug: '.well-known/measure.json' },
] as const

/** BindingPoint methods. Gauge the reading, never emit a metric. */
export const UNREAL_MEASURE_METHODS = [
  'Gauge',
  'Tick',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — measure, gauge, scale, unit. */
export const UNREAL_MEASURE_TRACKS = ['Measure', 'Gauge', 'Scale', 'Unit'] as const

const MEASURE = `https://${UNREAL_MEASURE_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const measureHrefOf = (slug: string): string => new URL(slug, MEASURE).href

/** Unreal measure. Gauge empty. Pixel Streaming opens this origin. */
export const qpuUnrealMeasureOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/measure', `${ORIGIN}/`).href
  const gauges = UNREAL_MEASURE_GAUGES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_MEASURE_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: measureHrefOf(row.slug),
  }))
  const methods = UNREAL_MEASURE_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_MEASURE_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const gauge = { name: 'Gauge' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_MEASURE_HOST }
  const holds =
    gauges.length === VE_FACES &&
    gauges.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    gauge.seat === 'empty' &&
    gauge.host === UNREAL_MEASURE_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_MEASURE_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal measure',
    kind: 'measure' as const,
    holds,
    seat: qpuSeatOf().seat,
    gauge,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    gauges,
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

export const qpuUnrealMeasureHolds = (m = qpuUnrealMeasureOf()): boolean =>
  m.holds === true &&
  m.kind === 'measure' &&
  m.seat === 'empty' &&
  m.gauge.seat === 'empty' &&
  m.gauge.host === UNREAL_MEASURE_HOST &&
  m.gauges[0]!.name === 'Measure' &&
  m.gauges[0]!.plugin === 'Rendering' &&
  m.census[0]!.slug === 'gauge' &&
  m.census.every((row) => new URL(row.href).hostname === UNREAL_MEASURE_HOST) &&
  m.methods[0]!.point === 'CPU' &&
  m.tracks[1]!.name === 'Gauge' &&
  new URL(m.streaming.href).pathname === '/measure'
