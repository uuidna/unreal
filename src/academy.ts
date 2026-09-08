// academy — Unreal Academy. Fourteen plugin-face courses, eight Coursera certificate tiles.
// Desk wiring. Numbers and addresses. Hardware QPU lane stays empty.
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Plugin-face courses — fourteen VE faces. Occupancy of Unreal Academy, not a campus. */
export const UNREAL_ACADEMY_COURSES = [
  'Lighting',
  'Collision',
  'Multiplayer',
  'MetaSounds',
  'Controls',
  'ControlRig',
  'Viewport',
  'Blueprints',
  'UMG',
  'MediaFramework',
  'OnlineServices',
  'Sequencer',
  'GameplayMessage',
  'Capstone',
] as const

/** Epic Games Game Design Professional Certificate — eight handle tiles. Slugs are the live census. */
export const UNREAL_ACADEMY_CERTIFICATES = [
  { name: 'GameDesign', slug: 'game-design' },
  { name: 'EngineFundamentals', slug: 'unreal-engine-fundamentals' },
  { name: 'LevelDesign', slug: 'level-design' },
  { name: 'BlueprintScripting', slug: 'blueprint-scripting' },
  { name: 'VisualAudio', slug: 'visual-audio' },
  { name: 'UserInterface', slug: 'user-interface' },
  { name: 'UserExperience', slug: 'user-experience' },
  { name: 'Prototyping', slug: 'prototyping' },
] as const

/** Unreal Academy educator methods — BindingPoint pentagram. */
export const UNREAL_ACADEMY_METHODS = [
  'Curriculum',
  'LearningPath',
  'SkillSet',
  'Classroom',
  'SpecialEvent',
] as const

/** Professional library tracks — inner tetra / Pixel Streaming tracks. */
export const UNREAL_ACADEMY_TRACKS = ['Foundations', 'Animation', 'Production', 'Programming'] as const

const ACADEMY = 'https://academy.unrealengine.com/'
const ORIGIN = `https://${QPU_HOST}`

const academyHrefOf = (slug: string): string => new URL(slug, ACADEMY).href

/** Unreal Academy. Pupil empty. Pixel Streaming opens this origin. */
export const qpuUnrealAcademyOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/academy', `${ORIGIN}/`).href
  const courses = UNREAL_ACADEMY_COURSES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const certificates = UNREAL_ACADEMY_CERTIFICATES.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: academyHrefOf(row.slug),
  }))
  const methods = UNREAL_ACADEMY_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_ACADEMY_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const pupil = { name: 'Pupil' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    courses.length === VE_FACES &&
    courses.length === engine.plugins.length &&
    certificates.length === HANDLE_HEXBITS &&
    certificates.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    pupil.seat === 'empty' &&
    certificates.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === 'academy.unrealengine.com'
    }) &&
    new URL(href).protocol === 'https:' &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal Academy',
    kind: 'academy' as const,
    holds,
    seat: qpuSeatOf().seat,
    pupil,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    courses,
    certificates,
    methods,
    tracks,
    chip: qpuSeatOf(),
    faces: VE_FACES,
    handle: HANDLE_HEXBITS,
    pentagram: QPU_POINTS.length,
    tetra: TETRA,
  }
}

export const qpuUnrealAcademyHolds = (a = qpuUnrealAcademyOf()): boolean =>
  a.holds === true &&
  a.kind === 'academy' &&
  a.seat === 'empty' &&
  a.pupil.seat === 'empty' &&
  a.courses[0]!.name === 'Lighting' &&
  a.courses[0]!.plugin === 'Rendering' &&
  a.certificates[0]!.slug === 'game-design' &&
  a.methods[0]!.point === 'CPU' &&
  a.tracks[3]!.stream === 'Input' &&
  new URL(a.streaming.href).pathname === '/academy'
