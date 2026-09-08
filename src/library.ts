// library — Unreal occupancy of Fab, Quixel Bridge, and the content vault. Fourteen named packs × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Vault empty. Hardware QPU lane stays empty.
// GET /apps stays sample templates. GET /art stays lookdev. GET /docs stays the catalog shelf. npm stamp stays packages.ts. This reading is /library (alias /fab).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Library packs — fourteen VE faces. Occupancy of the vault, not a downloaded asset. */
export const UNREAL_LIBRARY_PACKS = [
  'Fab',
  'Quixel',
  'Megascans',
  'Bridge',
  'Vault',
  'Pack',
  'Collection',
  'Tag',
  'License',
  'Import',
  'Migrate',
  'Marketplace',
  'Twinmotion',
  'Cite',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_LIBRARY_CENSUS = [
  { name: 'Fab', slug: 'fab-in-unreal-engine' },
  { name: 'Quixel', slug: 'quixel-bridge-in-unreal-engine' },
  { name: 'Megascans', slug: 'megascans-in-unreal-engine' },
  { name: 'ContentBrowser', slug: 'content-browser-in-unreal-engine' },
  { name: 'Migrate', slug: 'migrating-assets-in-unreal-engine' },
  { name: 'Registry', slug: 'asset-registry-in-unreal-engine' },
  { name: 'Content', slug: 'working-with-content-in-unreal-engine' },
  { name: 'Twinmotion', slug: 'twinmotion-in-unreal-engine' },
] as const

/** BindingPoint methods. Browse the vault, never download a pack. */
export const UNREAL_LIBRARY_METHODS = [
  'Browse',
  'Import',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — fab, quixel, vault, pack. */
export const UNREAL_LIBRARY_TRACKS = ['Fab', 'Quixel', 'Vault', 'Pack'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal library. Vault empty. Pixel Streaming opens this origin. */
export const qpuUnrealLibraryOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/library', `${ORIGIN}/`).href
  const packs = UNREAL_LIBRARY_PACKS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_LIBRARY_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_LIBRARY_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_LIBRARY_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const vault = { name: 'Vault' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    packs.length === VE_FACES &&
    packs.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    vault.seat === 'empty' &&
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
    product: 'Unreal library',
    kind: 'library' as const,
    holds,
    seat: qpuSeatOf().seat,
    vault,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    packs,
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

export const qpuUnrealLibraryHolds = (l = qpuUnrealLibraryOf()): boolean =>
  l.holds === true &&
  l.kind === 'library' &&
  l.seat === 'empty' &&
  l.vault.seat === 'empty' &&
  l.packs[0]!.name === 'Fab' &&
  l.packs[0]!.plugin === 'Rendering' &&
  l.census[0]!.slug === 'fab-in-unreal-engine' &&
  l.methods[0]!.point === 'CPU' &&
  l.tracks[2]!.name === 'Vault' &&
  new URL(l.streaming.href).pathname === '/library'
