// graph — Unreal occupancy of Blueprint, Material, Niagara, and Anim graphs. Fourteen named nodes × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Pin empty. Hardware QPU lane stays empty.
// GET /music stays MetaSounds. GET /strategies stays behavior trees. GET /art stays lookdev. This reading is /graph (alias /nodes).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Graph nodes — fourteen VE faces. Occupancy of the sheet, not a compiled Blueprint. */
export const UNREAL_GRAPH_NODES = [
  'Blueprint',
  'Material',
  'Niagara',
  'Anim',
  'ControlRig',
  'PCG',
  'Widget',
  'State',
  'Sequence',
  'Function',
  'Macro',
  'Comment',
  'Reroute',
  'Pin',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_GRAPH_CENSUS = [
  { name: 'Blueprints', slug: 'blueprints-visual-scripting-in-unreal-engine' },
  { name: 'Materials', slug: 'materials-in-unreal-engine' },
  { name: 'Niagara', slug: 'niagara-effects-in-unreal-engine' },
  { name: 'AnimBlueprint', slug: 'animation-blueprint-in-unreal-engine' },
  { name: 'ControlRig', slug: 'control-rig-in-unreal-engine' },
  { name: 'PCG', slug: 'procedural-content-generation-in-unreal-engine' },
  { name: 'MaterialEditor', slug: 'material-editor-in-unreal-engine' },
  { name: 'NiagaraOverview', slug: 'overview-of-niagara-effects-for-unreal-engine' },
] as const

/** BindingPoint methods. Wire the sheet, never compile a graph. */
export const UNREAL_GRAPH_METHODS = [
  'Wire',
  'Pin',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — blueprint, material, niagara, anim. */
export const UNREAL_GRAPH_TRACKS = ['Blueprint', 'Material', 'Niagara', 'Anim'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal graph. Pin empty. Pixel Streaming opens this origin. */
export const qpuUnrealGraphOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/graph', `${ORIGIN}/`).href
  const nodes = UNREAL_GRAPH_NODES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_GRAPH_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_GRAPH_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_GRAPH_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const pin = { name: 'Pin' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    nodes.length === VE_FACES &&
    nodes.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    pin.seat === 'empty' &&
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
    product: 'Unreal graph',
    kind: 'graph' as const,
    holds,
    seat: qpuSeatOf().seat,
    pin,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    nodes,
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

export const qpuUnrealGraphHolds = (g = qpuUnrealGraphOf()): boolean =>
  g.holds === true &&
  g.kind === 'graph' &&
  g.seat === 'empty' &&
  g.pin.seat === 'empty' &&
  g.nodes[0]!.name === 'Blueprint' &&
  g.nodes[0]!.plugin === 'Rendering' &&
  g.census[0]!.slug === 'blueprints-visual-scripting-in-unreal-engine' &&
  g.methods[0]!.point === 'CPU' &&
  g.tracks[2]!.name === 'Niagara' &&
  new URL(g.streaming.href).pathname === '/graph'
