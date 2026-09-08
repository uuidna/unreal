// animation — Unreal occupancy of sequences, montages, Control Rig, and Anim Blueprints. Fourteen named clips × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Clip empty. Hardware QPU lane stays empty.
// GET /graph stays Blueprint/Niagara nodes. GET /human stays MetaHuman. GET /speech stays visemes. This reading is /animation (alias /anim).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Animation clips — fourteen VE faces. Occupancy of the sequence, not a playing pose. */
export const UNREAL_ANIMATION_CLIPS = [
  'Sequence',
  'Montage',
  'Blend',
  'Pose',
  'Skeleton',
  'ControlRig',
  'IK',
  'Physics',
  'Notify',
  'Curve',
  'Slot',
  'Layer',
  'AnimBP',
  'Clip',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_ANIMATION_CENSUS = [
  { name: 'Animation', slug: 'animation-in-unreal-engine' },
  { name: 'AnimBlueprint', slug: 'animation-blueprint-in-unreal-engine' },
  { name: 'Montage', slug: 'animation-montages-in-unreal-engine' },
  { name: 'ControlRig', slug: 'control-rig-in-unreal-engine' },
  { name: 'Skeleton', slug: 'skeletal-mesh-animation-system-in-unreal-engine' },
  { name: 'IK', slug: 'ik-rig-in-unreal-engine' },
  { name: 'Sequencer', slug: 'unreal-engine-sequencer-movie-tool-overview' },
  { name: 'Physics', slug: 'physics-asset-editor-in-unreal-engine' },
] as const

/** BindingPoint methods. Pose the sheet, never play a clip. */
export const UNREAL_ANIMATION_METHODS = [
  'Pose',
  'Blend',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — sequence, pose, rig, notify. */
export const UNREAL_ANIMATION_TRACKS = ['Sequence', 'Pose', 'Rig', 'Notify'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal animation. Clip empty. Pixel Streaming opens this origin. */
export const qpuUnrealAnimationOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/animation', `${ORIGIN}/`).href
  const clips = UNREAL_ANIMATION_CLIPS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_ANIMATION_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_ANIMATION_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_ANIMATION_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const clip = { name: 'Clip' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    clips.length === VE_FACES &&
    clips.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    clip.seat === 'empty' &&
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
    product: 'Unreal animation',
    kind: 'animation' as const,
    holds,
    seat: qpuSeatOf().seat,
    clip,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    clips,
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

export const qpuUnrealAnimationHolds = (a = qpuUnrealAnimationOf()): boolean =>
  a.holds === true &&
  a.kind === 'animation' &&
  a.seat === 'empty' &&
  a.clip.seat === 'empty' &&
  a.clips[0]!.name === 'Sequence' &&
  a.clips[0]!.plugin === 'Rendering' &&
  a.census[0]!.slug === 'animation-in-unreal-engine' &&
  a.methods[0]!.point === 'CPU' &&
  a.tracks[2]!.name === 'Rig' &&
  new URL(a.streaming.href).pathname === '/animation'
