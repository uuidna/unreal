// quality — Unreal occupancy of scalability groups and quality presets. Fourteen named grades × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Preset empty. Hardware QPU lane stays empty.
// GET /art stays lookdev. GET /scale stays serverless. This reading is /quality (alias /presets).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Scalability grades — fourteen VE faces. Occupancy of the preset, not a live quality setting. */
export const UNREAL_QUALITY_GRADES = [
  'Scalability',
  'Low',
  'Medium',
  'High',
  'Epic',
  'Cinematic',
  'ViewDistance',
  'AntiAliasing',
  'PostProcess',
  'Shadows',
  'GlobalIllumination',
  'Reflections',
  'Effects',
  'Foliage',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_QUALITY_CENSUS = [
  { name: 'Scalability', slug: 'scalability-in-unreal-engine' },
  { name: 'Reference', slug: 'scalability-reference-in-unreal-engine' },
  { name: 'DeviceProfiles', slug: 'device-profiles-in-unreal-engine' },
  { name: 'CVars', slug: 'console-variables-in-unreal-engine' },
  { name: 'QualityLevels', slug: 'setting-up-quality-levels-in-unreal-engine' },
  { name: 'TSR', slug: 'temporal-super-resolution-in-unreal-engine' },
  { name: 'ScreenPercentage', slug: 'screen-percentage-in-unreal-engine' },
  { name: 'Platform', slug: 'platform-specific-rendering-in-unreal-engine' },
] as const

/** BindingPoint methods. Grade the sheet, never set a live quality cvar. */
export const UNREAL_QUALITY_METHODS = [
  'Scale',
  'Grade',
  'Cook',
  'Cite',
  'Profile',
] as const

/** Inner tetra — low, high, epic, cinematic. */
export const UNREAL_QUALITY_TRACKS = ['Low', 'High', 'Epic', 'Cinematic'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal quality. Preset empty. Pixel Streaming opens this origin. */
export const qpuUnrealQualityOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/quality', `${ORIGIN}/`).href
  const grades = UNREAL_QUALITY_GRADES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_QUALITY_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_QUALITY_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_QUALITY_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const preset = { name: 'Preset' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    grades.length === VE_FACES &&
    grades.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    preset.seat === 'empty' &&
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
    product: 'Unreal quality',
    kind: 'quality' as const,
    holds,
    seat: qpuSeatOf().seat,
    preset,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    grades,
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

export const qpuUnrealQualityHolds = (q = qpuUnrealQualityOf()): boolean =>
  q.holds === true &&
  q.kind === 'quality' &&
  q.seat === 'empty' &&
  q.preset.seat === 'empty' &&
  q.grades[0]!.name === 'Scalability' &&
  q.grades[0]!.plugin === 'Rendering' &&
  q.census[0]!.slug === 'scalability-in-unreal-engine' &&
  q.methods[0]!.point === 'CPU' &&
  q.tracks[2]!.name === 'Epic' &&
  new URL(q.streaming.href).pathname === '/quality'
