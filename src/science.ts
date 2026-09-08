// science — Unreal science domains. Fourteen plugin sciences, eight Epic /uses industries.
// Desk wiring. Numbers and addresses. Hardware QPU lane stays empty.
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Plugin-face sciences — fourteen VE faces. Occupancy of the engine, not a foundry lab. */
export const UNREAL_SCIENCE_DOMAINS = [
  'Optics',
  'Mechanics',
  'DistributedSystems',
  'Acoustics',
  'HumanFactors',
  'Kinematics',
  'Instrumentation',
  'ComputerScience',
  'Visualization',
  'Imaging',
  'Teleoperation',
  'Chronometry',
  'Communications',
  'Interdisciplinary',
] as const

/** Epic public /uses industries — eight handle tiles. Slugs are the live census. */
export const UNREAL_INDUSTRIES = [
  { name: 'Games', slug: 'games' },
  { name: 'FilmTelevision', slug: 'film-television' },
  { name: 'Architecture', slug: 'architecture' },
  { name: 'Automotive', slug: 'automotive' },
  { name: 'Animation', slug: 'animation' },
  { name: 'BroadcastLive', slug: 'broadcast-live-events' },
  { name: 'Simulation', slug: 'simulation' },
  { name: 'Advertising', slug: 'advertising' },
] as const

/** Computational-science methods — BindingPoint pentagram. */
export const UNREAL_SCIENCE_METHODS = [
  'Compute',
  'Visualize',
  'Model',
  'Measure',
  'Archive',
] as const

/** Lab frames — inner tetra / Pixel Streaming tracks. */
export const UNREAL_SCIENCE_LABS = ['Field', 'Bench', 'Silico', 'Stream'] as const

const EPIC_USES = 'https://www.unrealengine.com/'
const ORIGIN = `https://${QPU_HOST}`

const usesHrefOf = (slug: string): string => new URL(`/uses/${slug}`, EPIC_USES).href

/** Unreal science domains. Editor empty. Pixel Streaming opens this origin. */
export const qpuUnrealScienceOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/science', `${ORIGIN}/`).href
  const domains = UNREAL_SCIENCE_DOMAINS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const industries = UNREAL_INDUSTRIES.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: usesHrefOf(row.slug),
  }))
  const methods = UNREAL_SCIENCE_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const labs = UNREAL_SCIENCE_LABS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const holds =
    domains.length === VE_FACES &&
    domains.length === engine.plugins.length &&
    industries.length === HANDLE_HEXBITS &&
    industries.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    labs.length === TETRA &&
    industries.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === 'www.unrealengine.com'
    }) &&
    new URL(href).protocol === 'https:' &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal science domains',
    kind: 'science' as const,
    holds,
    seat: qpuSeatOf().seat,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    domains,
    industries,
    methods,
    labs,
    chip: qpuSeatOf(),
    faces: VE_FACES,
    handle: HANDLE_HEXBITS,
    pentagram: QPU_POINTS.length,
    tetra: TETRA,
  }
}

export const qpuUnrealScienceHolds = (s = qpuUnrealScienceOf()): boolean =>
  s.holds === true &&
  s.kind === 'science' &&
  s.seat === 'empty' &&
  s.domains[0]!.name === 'Optics' &&
  s.domains[0]!.plugin === 'Rendering' &&
  s.industries[0]!.slug === 'games' &&
  s.methods[0]!.point === 'CPU' &&
  s.labs[3]!.stream === 'Input' &&
  new URL(s.streaming.href).pathname === '/science'
