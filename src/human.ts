// human — Unreal occupancy of MetaHuman body, face, and groom. Fourteen named figures × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Figure empty. Hardware QPU lane stays empty.
// GET /speech stays visemes. GET /face/N stays VE faces. This reading is /human (alias /metahuman).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Figure parts — fourteen VE faces. Occupancy of MetaHuman, not a spawned pawn. */
export const UNREAL_HUMAN_PARTS = [
  'MetaHuman',
  'Body',
  'Face',
  'Groom',
  'Skin',
  'Eyes',
  'Teeth',
  'Clothing',
  'Rig',
  'Animator',
  'DNA',
  'Mesh',
  'LOD',
  'Crowd',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_HUMAN_CENSUS = [
  { name: 'MetaHuman', slug: 'metahuman-in-unreal-engine' },
  { name: 'Creator', slug: 'metahuman-creator-in-unreal-engine' },
  { name: 'Groom', slug: 'groom-in-unreal-engine' },
  { name: 'SkeletalMesh', slug: 'skeletal-mesh-in-unreal-engine' },
  { name: 'ControlRig', slug: 'control-rig-in-unreal-engine' },
  { name: 'IKRetargeter', slug: 'ik-retargeter-in-unreal-engine' },
  { name: 'Clothing', slug: 'clothing-tool-in-unreal-engine' },
  { name: 'LOD', slug: 'skeletal-mesh-lods-in-unreal-engine' },
] as const

/** BindingPoint methods. Rig the sheet, never spawn a pawn. */
export const UNREAL_HUMAN_METHODS = [
  'Rig',
  'Groom',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — body, face, groom, rig. */
export const UNREAL_HUMAN_TRACKS = ['Body', 'Face', 'Groom', 'Rig'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal human. Figure empty. Pixel Streaming opens this origin. */
export const qpuUnrealHumanOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/human', `${ORIGIN}/`).href
  const parts = UNREAL_HUMAN_PARTS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_HUMAN_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_HUMAN_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_HUMAN_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const figure = { name: 'Figure' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    parts.length === VE_FACES &&
    parts.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    figure.seat === 'empty' &&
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
    product: 'Unreal human',
    kind: 'human' as const,
    holds,
    seat: qpuSeatOf().seat,
    figure,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    parts,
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

export const qpuUnrealHumanHolds = (h = qpuUnrealHumanOf()): boolean =>
  h.holds === true &&
  h.kind === 'human' &&
  h.seat === 'empty' &&
  h.figure.seat === 'empty' &&
  h.parts[0]!.name === 'MetaHuman' &&
  h.parts[0]!.plugin === 'Rendering' &&
  h.census[0]!.slug === 'metahuman-in-unreal-engine' &&
  h.methods[0]!.point === 'CPU' &&
  h.tracks[1]!.name === 'Face' &&
  new URL(h.streaming.href).pathname === '/human'
