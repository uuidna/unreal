// docs — Unreal occupancy of the Epic documentation catalog. Fourteen named shelves × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Shelf empty. Hardware QPU lane stays empty.
// GET /paper stays the research paper. GET /manual stays the QPU user manual. This reading is /docs (alias /guides).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Documentation shelves — fourteen VE faces. Occupancy of the catalog, not a written page. */
export const UNREAL_DOC_SHELVES = [
  'GettingStarted',
  'Rendering',
  'Gameplay',
  'Animation',
  'Audio',
  'Physics',
  'Networking',
  'UI',
  'Editor',
  'Platforms',
  'Programming',
  'Samples',
  'ReleaseNotes',
  'API',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_DOC_CENSUS = [
  { name: 'GettingStarted', slug: 'getting-started-in-unreal-engine' },
  { name: 'Basics', slug: 'understanding-the-basics' },
  { name: 'Programming', slug: 'programming-and-scripting' },
  { name: 'Blueprints', slug: 'blueprints-visual-scripting-in-unreal-engine' },
  { name: 'Content', slug: 'working-with-content-in-unreal-engine' },
  { name: 'Worlds', slug: 'building-virtual-worlds' },
  { name: 'Pipeline', slug: 'setting-up-your-production-pipeline' },
  { name: 'API', slug: 'api' },
] as const

/** BindingPoint methods. Cite the catalog, never write a page. */
export const UNREAL_DOC_METHODS = [
  'Cite',
  'Browse',
  'Search',
  'File',
  'Name',
] as const

/** Inner tetra — guide, api, sample, note. */
export const UNREAL_DOC_TRACKS = ['Guide', 'API', 'Sample', 'Note'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal docs. Shelf empty. Pixel Streaming opens this origin. */
export const qpuUnrealDocsOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/docs', `${ORIGIN}/`).href
  const shelves = UNREAL_DOC_SHELVES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_DOC_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_DOC_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_DOC_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const shelf = { name: 'Shelf' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    shelves.length === VE_FACES &&
    shelves.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    shelf.seat === 'empty' &&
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
    product: 'Unreal docs',
    kind: 'docs' as const,
    holds,
    seat: qpuSeatOf().seat,
    shelf,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    shelves,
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

export const qpuUnrealDocsHolds = (d = qpuUnrealDocsOf()): boolean =>
  d.holds === true &&
  d.kind === 'docs' &&
  d.seat === 'empty' &&
  d.shelf.seat === 'empty' &&
  d.shelves[0]!.name === 'GettingStarted' &&
  d.shelves[0]!.plugin === 'Rendering' &&
  d.census[0]!.slug === 'getting-started-in-unreal-engine' &&
  d.methods[0]!.point === 'CPU' &&
  d.tracks[1]!.name === 'API' &&
  new URL(d.streaming.href).pathname === '/docs'
