// research — Unreal occupancy of the named research host. Fourteen named labs × eight research.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Lab empty. Hardware QPU lane stays empty.
// GET /paper stays the research-software paper. GET /theorems stays cited keys. GET /academy stays the pupil. GET /science stays domains. GET /docs stays the shelf. This package does not mint keys. This reading is /research (alias /lab).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named research host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_RESEARCH_HOST = 'research.uuidna.com'

/** Research labs — fourteen VE faces. Occupancy of the lab, not a minted theorem. */
export const UNREAL_RESEARCH_LABS = [
  'Research',
  'Lab',
  'Study',
  'Journal',
  'Preprint',
  'Abstract',
  'Method',
  'Result',
  'Review',
  'Cite',
  'Desk',
  'Archive',
  'Standing',
  'Kernel',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are research.uuidna.com doors. */
export const UNREAL_RESEARCH_CENSUS = [
  { name: 'Lab', slug: 'lab' },
  { name: 'Study', slug: 'study' },
  { name: 'Journal', slug: 'journal' },
  { name: 'Preprint', slug: 'preprint' },
  { name: 'Cite', slug: 'cite' },
  { name: 'Desk', slug: 'desk' },
  { name: 'Archive', slug: 'archive' },
  { name: 'WellKnown', slug: '.well-known/research.json' },
] as const

/** BindingPoint methods. Cite the lab, never mint a key. */
export const UNREAL_RESEARCH_METHODS = [
  'Cite',
  'Tick',
  'Cook',
  'Name',
  'Bind',
] as const

/** Inner tetra — research, lab, study, journal. */
export const UNREAL_RESEARCH_TRACKS = ['Research', 'Lab', 'Study', 'Journal'] as const

const RESEARCH = `https://${UNREAL_RESEARCH_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const researchHrefOf = (slug: string): string => new URL(slug, RESEARCH).href

/** Unreal research. Lab empty. Pixel Streaming opens this origin. */
export const qpuUnrealResearchOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/research', `${ORIGIN}/`).href
  const labs = UNREAL_RESEARCH_LABS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_RESEARCH_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: researchHrefOf(row.slug),
  }))
  const methods = UNREAL_RESEARCH_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_RESEARCH_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const lab = { name: 'Lab' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_RESEARCH_HOST }
  const holds =
    labs.length === VE_FACES &&
    labs.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    lab.seat === 'empty' &&
    lab.host === UNREAL_RESEARCH_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_RESEARCH_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal research',
    kind: 'research' as const,
    holds,
    seat: qpuSeatOf().seat,
    lab,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    labs,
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

export const qpuUnrealResearchHolds = (r = qpuUnrealResearchOf()): boolean =>
  r.holds === true &&
  r.kind === 'research' &&
  r.seat === 'empty' &&
  r.lab.seat === 'empty' &&
  r.lab.host === UNREAL_RESEARCH_HOST &&
  r.labs[0]!.name === 'Research' &&
  r.labs[0]!.plugin === 'Rendering' &&
  r.census[0]!.slug === 'lab' &&
  r.census.every((row) => new URL(row.href).hostname === UNREAL_RESEARCH_HOST) &&
  r.methods[0]!.point === 'CPU' &&
  r.tracks[1]!.name === 'Lab' &&
  new URL(r.streaming.href).pathname === '/research'
