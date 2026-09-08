// art — Unreal occupancy of materials, textures, and lookdev. Fourteen named looks × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Canvas empty. Hardware QPU lane stays empty.
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Lookdev surfaces — fourteen VE faces. Occupancy of the canvas, not a rendered frame. */
export const UNREAL_ART_LOOKS = [
  'Material',
  'Texture',
  'Substrate',
  'Nanite',
  'Lumen',
  'Niagara',
  'Sequencer',
  'MetaHuman',
  'Groom',
  'Decal',
  'PostProcess',
  'VirtualTexture',
  'Displacement',
  'LookDev',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_ART_CENSUS = [
  { name: 'Materials', slug: 'materials' },
  { name: 'Textures', slug: 'textures-in-unreal-engine' },
  { name: 'Substrate', slug: 'substrate-materials-in-unreal-engine' },
  { name: 'Nanite', slug: 'nanite-virtualized-geometry-in-unreal-engine' },
  { name: 'Lumen', slug: 'lumen-global-illumination-and-reflections-in-unreal-engine' },
  { name: 'Niagara', slug: 'niagara-visual-effects-in-unreal-engine' },
  { name: 'PostProcess', slug: 'post-process-effects-in-unreal-engine' },
  { name: 'VirtualTexturing', slug: 'virtual-texturing-in-unreal-engine' },
] as const

/** BindingPoint methods. Look the sheet, never render a frame. */
export const UNREAL_ART_METHODS = [
  'Look',
  'Shade',
  'Cook',
  'Cite',
  'Paint',
] as const

/** Inner tetra — material, texture, light, mesh. */
export const UNREAL_ART_TRACKS = ['Material', 'Texture', 'Light', 'Mesh'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal art. Canvas empty. Pixel Streaming opens this origin. */
export const qpuUnrealArtOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/art', `${ORIGIN}/`).href
  const looks = UNREAL_ART_LOOKS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_ART_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_ART_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_ART_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const canvas = { name: 'Canvas' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    looks.length === VE_FACES &&
    looks.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    canvas.seat === 'empty' &&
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
    product: 'Unreal art',
    kind: 'art' as const,
    holds,
    seat: qpuSeatOf().seat,
    canvas,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    looks,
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

export const qpuUnrealArtHolds = (a = qpuUnrealArtOf()): boolean =>
  a.holds === true &&
  a.kind === 'art' &&
  a.seat === 'empty' &&
  a.canvas.seat === 'empty' &&
  a.looks[0]!.name === 'Material' &&
  a.looks[0]!.plugin === 'Rendering' &&
  a.census[0]!.slug === 'materials' &&
  a.methods[0]!.point === 'CPU' &&
  a.tracks[2]!.name === 'Light' &&
  new URL(a.streaming.href).pathname === '/art'
