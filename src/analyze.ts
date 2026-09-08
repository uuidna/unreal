// analyze — Unreal occupancy of the named analyze host. Fourteen named probes × eight analyze.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Probe empty. Hardware QPU lane stays empty.
// GET /insights stays Unreal Insights. GET /trace stays that alias. GET /audit stays the named ledger. GET /metrics stays formula vs peer. GET /perf stays tick occupancy. This reading is /analyze (alias /probe).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named analyze host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_ANALYZE_HOST = 'analyze.uuidna.com'

/** Analyze probes — fourteen VE faces. Occupancy of the probe, not a captured trace. */
export const UNREAL_ANALYZE_PROBES = [
  'Analyze',
  'Probe',
  'Sample',
  'Span',
  'Profile',
  'Histogram',
  'Counter',
  'Gauge',
  'Flame',
  'Budget',
  'Filter',
  'Window',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are analyze.uuidna.com doors. */
export const UNREAL_ANALYZE_CENSUS = [
  { name: 'Probe', slug: 'probe' },
  { name: 'Sample', slug: 'sample' },
  { name: 'Span', slug: 'span' },
  { name: 'Profile', slug: 'profile' },
  { name: 'Histogram', slug: 'histogram' },
  { name: 'Flame', slug: 'flame' },
  { name: 'Budget', slug: 'budget' },
  { name: 'WellKnown', slug: '.well-known/analyze.json' },
] as const

/** BindingPoint methods. Probe the sample, never capture a trace. */
export const UNREAL_ANALYZE_METHODS = [
  'Probe',
  'Tick',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — analyze, probe, sample, span. */
export const UNREAL_ANALYZE_TRACKS = ['Analyze', 'Probe', 'Sample', 'Span'] as const

const ANALYZE = `https://${UNREAL_ANALYZE_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const analyzeHrefOf = (slug: string): string => new URL(slug, ANALYZE).href

/** Unreal analyze. Probe empty. Pixel Streaming opens this origin. */
export const qpuUnrealAnalyzeOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/analyze', `${ORIGIN}/`).href
  const probes = UNREAL_ANALYZE_PROBES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_ANALYZE_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: analyzeHrefOf(row.slug),
  }))
  const methods = UNREAL_ANALYZE_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_ANALYZE_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const probe = { name: 'Probe' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_ANALYZE_HOST }
  const holds =
    probes.length === VE_FACES &&
    probes.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    probe.seat === 'empty' &&
    probe.host === UNREAL_ANALYZE_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_ANALYZE_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal analyze',
    kind: 'analyze' as const,
    holds,
    seat: qpuSeatOf().seat,
    probe,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    probes,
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

export const qpuUnrealAnalyzeHolds = (a = qpuUnrealAnalyzeOf()): boolean =>
  a.holds === true &&
  a.kind === 'analyze' &&
  a.seat === 'empty' &&
  a.probe.seat === 'empty' &&
  a.probe.host === UNREAL_ANALYZE_HOST &&
  a.probes[0]!.name === 'Analyze' &&
  a.probes[0]!.plugin === 'Rendering' &&
  a.census[0]!.slug === 'probe' &&
  a.census.every((row) => new URL(row.href).hostname === UNREAL_ANALYZE_HOST) &&
  a.methods[0]!.point === 'CPU' &&
  a.tracks[1]!.name === 'Probe' &&
  new URL(a.streaming.href).pathname === '/analyze'
