// strategies — Unreal occupancy of behavior trees, EQS, and StateTree. Fourteen named plans × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Planner empty. Hardware QPU lane stays empty.
// GET /battle stays GAS combat. GET /tournament stays the ladder. This reading is /strategies (alias /tactics).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** AI plans — fourteen VE faces. Occupancy of the tree, not a running controller. */
export const UNREAL_STRATEGY_PLANS = [
  'BehaviorTree',
  'Blackboard',
  'EQS',
  'StateTree',
  'Utility',
  'Mass',
  'Perception',
  'Crowd',
  'SmartObject',
  'NavMesh',
  'Controller',
  'Task',
  'Decorator',
  'Service',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_STRATEGY_CENSUS = [
  { name: 'BehaviorTrees', slug: 'behavior-trees-in-unreal-engine' },
  { name: 'Blackboard', slug: 'blackboard-in-unreal-engine' },
  { name: 'EQS', slug: 'environment-query-system-in-unreal-engine' },
  { name: 'StateTree', slug: 'state-tree-in-unreal-engine' },
  { name: 'Perception', slug: 'ai-perception-in-unreal-engine' },
  { name: 'Mass', slug: 'mass-entity-in-unreal-engine' },
  { name: 'Navigation', slug: 'navigation-system-in-unreal-engine' },
  { name: 'SmartObjects', slug: 'smart-objects-in-unreal-engine' },
] as const

/** BindingPoint methods. Plan the sheet, never run a controller. */
export const UNREAL_STRATEGY_METHODS = [
  'Plan',
  'Query',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — tree, query, state, crowd. */
export const UNREAL_STRATEGY_TRACKS = ['Tree', 'Query', 'State', 'Crowd'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal strategies. Planner empty. Pixel Streaming opens this origin. */
export const qpuUnrealStrategiesOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/strategies', `${ORIGIN}/`).href
  const plans = UNREAL_STRATEGY_PLANS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_STRATEGY_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_STRATEGY_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_STRATEGY_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const planner = { name: 'Planner' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    plans.length === VE_FACES &&
    plans.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    planner.seat === 'empty' &&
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
    product: 'Unreal strategies',
    kind: 'strategies' as const,
    holds,
    seat: qpuSeatOf().seat,
    planner,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    plans,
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

export const qpuUnrealStrategiesHolds = (s = qpuUnrealStrategiesOf()): boolean =>
  s.holds === true &&
  s.kind === 'strategies' &&
  s.seat === 'empty' &&
  s.planner.seat === 'empty' &&
  s.plans[0]!.name === 'BehaviorTree' &&
  s.plans[0]!.plugin === 'Rendering' &&
  s.census[0]!.slug === 'behavior-trees-in-unreal-engine' &&
  s.methods[0]!.point === 'CPU' &&
  s.tracks[2]!.name === 'State' &&
  new URL(s.streaming.href).pathname === '/strategies'
