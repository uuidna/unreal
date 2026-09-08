// audit — Unreal occupancy of Insights, traces, and stat commands. Fourteen named probes × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Trace empty. Hardware QPU lane stays empty.
// MCP qpu_audit stays the SEO census. GET /metrics stays formula vs peer. This reading is /insights (alias /trace).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Profile probes — fourteen VE faces. Occupancy of Insights, not a live capture. */
export const UNREAL_AUDIT_PROBES = [
  'Insights',
  'Trace',
  'Stat',
  'CSV',
  'Session',
  'Profiler',
  'Memory',
  'CPU',
  'GPU',
  'Network',
  'Automation',
  'Screenshot',
  'Log',
  'Dump',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_AUDIT_CENSUS = [
  { name: 'Insights', slug: 'unreal-insights' },
  { name: 'Trace', slug: 'trace-in-unreal-engine' },
  { name: 'Stat', slug: 'stat-commands-in-unreal-engine' },
  { name: 'CSV', slug: 'csv-profiler-in-unreal-engine' },
  { name: 'Session', slug: 'session-frontend-in-unreal-engine' },
  { name: 'Profiling', slug: 'profiling-in-unreal-engine' },
  { name: 'Automation', slug: 'automation-system-in-unreal-engine' },
  { name: 'Logging', slug: 'logging-in-unreal-engine' },
] as const

/** BindingPoint methods. Trace the sheet, never capture a live session. */
export const UNREAL_AUDIT_METHODS = [
  'Trace',
  'Stat',
  'Cook',
  'Cite',
  'Probe',
] as const

/** Inner tetra — insights, trace, stat, log. */
export const UNREAL_AUDIT_TRACKS = ['Insights', 'Trace', 'Stat', 'Log'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal audit. Trace empty. Pixel Streaming opens this origin. */
export const qpuUnrealAuditOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/insights', `${ORIGIN}/`).href
  const probes = UNREAL_AUDIT_PROBES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_AUDIT_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_AUDIT_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_AUDIT_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const trace = { name: 'Trace' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    probes.length === VE_FACES &&
    probes.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    trace.seat === 'empty' &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === 'dev.epicgames.com' && u.pathname === `/documentation/en-us/unreal-engine/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal audit',
    kind: 'insights' as const,
    holds,
    seat: qpuSeatOf().seat,
    trace,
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

export const qpuUnrealAuditHolds = (a = qpuUnrealAuditOf()): boolean =>
  a.holds === true &&
  a.kind === 'insights' &&
  a.seat === 'empty' &&
  a.trace.seat === 'empty' &&
  a.probes[0]!.name === 'Insights' &&
  a.probes[0]!.plugin === 'Rendering' &&
  a.census[0]!.slug === 'unreal-insights' &&
  a.methods[0]!.point === 'CPU' &&
  a.tracks[2]!.name === 'Stat' &&
  new URL(a.streaming.href).pathname === '/insights'
