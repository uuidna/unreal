// collections — Unreal occupancy of Content Browser collections. Fourteen named sets × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Set empty. Hardware QPU lane stays empty.
// GET /library stays the Fab vault. GET /card stays the Paper2D deck. GET /docs stays the catalog shelf. This reading is /collections (alias /sets).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Collection kinds — fourteen VE faces. Occupancy of the set, not a gathered asset. */
export const UNREAL_COLLECTION_KINDS = [
  'Collection',
  'Static',
  'Dynamic',
  'Shared',
  'Private',
  'Smart',
  'Folder',
  'Filter',
  'Tag',
  'Member',
  'Pin',
  'Color',
  'Archive',
  'Cite',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_COLLECTION_CENSUS = [
  { name: 'Collections', slug: 'using-collections-in-unreal-engine' },
  { name: 'Browser', slug: 'content-browser-interface-in-unreal-engine' },
  { name: 'Filters', slug: 'filters-in-the-content-browser-in-unreal-engine' },
  { name: 'Favorites', slug: 'favorites-in-unreal-engine' },
  { name: 'Developers', slug: 'developers-folder-in-unreal-engine' },
  { name: 'Sources', slug: 'sources-panel-in-unreal-engine' },
  { name: 'Find', slug: 'finding-assets-in-unreal-engine' },
  { name: 'Organize', slug: 'organizing-content-in-unreal-engine' },
] as const

/** BindingPoint methods. Gather the set, never download a pack. */
export const UNREAL_COLLECTION_METHODS = [
  'Gather',
  'Filter',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — static, dynamic, shared, set. */
export const UNREAL_COLLECTION_TRACKS = ['Static', 'Dynamic', 'Shared', 'Set'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal collections. Set empty. Pixel Streaming opens this origin. */
export const qpuUnrealCollectionsOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/collections', `${ORIGIN}/`).href
  const kinds = UNREAL_COLLECTION_KINDS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_COLLECTION_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_COLLECTION_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_COLLECTION_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const set = { name: 'Set' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    kinds.length === VE_FACES &&
    kinds.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    set.seat === 'empty' &&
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
    product: 'Unreal collections',
    kind: 'collections' as const,
    holds,
    seat: qpuSeatOf().seat,
    set,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    kinds,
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

export const qpuUnrealCollectionsHolds = (c = qpuUnrealCollectionsOf()): boolean =>
  c.holds === true &&
  c.kind === 'collections' &&
  c.seat === 'empty' &&
  c.set.seat === 'empty' &&
  c.kinds[0]!.name === 'Collection' &&
  c.kinds[0]!.plugin === 'Rendering' &&
  c.census[0]!.slug === 'using-collections-in-unreal-engine' &&
  c.methods[0]!.point === 'CPU' &&
  c.tracks[3]!.name === 'Set' &&
  new URL(c.streaming.href).pathname === '/collections'
