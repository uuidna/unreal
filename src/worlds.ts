// worlds — Unreal occupancy of World Partition. Fourteen named layers × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Level empty. Hardware QPU lane stays empty.
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** World layers — fourteen VE faces. Occupancy of the partition, not a loaded UWorld. */
export const UNREAL_WORLD_LAYERS = [
  'Persistent',
  'Streaming',
  'Partition',
  'Cell',
  'HLOD',
  'DataLayers',
  'Landscape',
  'Water',
  'Foliage',
  'Lighting',
  'Navigation',
  'Physics',
  'Audio',
  'Sublevel',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_WORLD_CENSUS = [
  { name: 'WorldPartition', slug: 'world-partition-in-unreal-engine' },
  { name: 'LevelStreaming', slug: 'level-streaming-in-unreal-engine' },
  { name: 'WorldSettings', slug: 'world-settings-in-unreal-engine' },
  { name: 'HLOD', slug: 'hierarchical-level-of-detail-in-unreal-engine' },
  { name: 'OneFilePerActor', slug: 'one-file-per-actor-in-unreal-engine' },
  { name: 'DataLayers', slug: 'world-partition-data-layers-in-unreal-engine' },
  { name: 'Landscape', slug: 'landscape-in-unreal-engine' },
  { name: 'Levels', slug: 'levels' },
] as const

/** BindingPoint methods. Partition the sheet, never load a map. */
export const UNREAL_WORLD_METHODS = [
  'Load',
  'Stream',
  'Partition',
  'Cook',
  'Cite',
] as const

/** Inner tetra — persistent, streaming, partition, cell. */
export const UNREAL_WORLD_TRACKS = ['Persistent', 'Streaming', 'Partition', 'Cell'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal worlds. Level empty. Pixel Streaming opens this origin. */
export const qpuUnrealWorldsOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/worlds', `${ORIGIN}/`).href
  const layers = UNREAL_WORLD_LAYERS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_WORLD_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_WORLD_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_WORLD_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const level = { name: 'Level' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    layers.length === VE_FACES &&
    layers.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    level.seat === 'empty' &&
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
    product: 'Unreal worlds',
    kind: 'worlds' as const,
    holds,
    seat: qpuSeatOf().seat,
    level,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    layers,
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

export const qpuUnrealWorldsHolds = (w = qpuUnrealWorldsOf()): boolean =>
  w.holds === true &&
  w.kind === 'worlds' &&
  w.seat === 'empty' &&
  w.level.seat === 'empty' &&
  w.layers[0]!.name === 'Persistent' &&
  w.layers[0]!.plugin === 'Rendering' &&
  w.census[0]!.slug === 'world-partition-in-unreal-engine' &&
  w.methods[0]!.point === 'CPU' &&
  w.tracks[2]!.name === 'Partition' &&
  new URL(w.streaming.href).pathname === '/worlds'
