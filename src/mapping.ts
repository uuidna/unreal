// mapping — Unreal occupancy of Enhanced Input. Fourteen trigger faces × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Mapper empty. Hardware QPU lane stays empty.
// GET /bindings stays the fused provider census. This reading is /mapping (alias /input).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Enhanced Input trigger faces — fourteen VE. Occupancy of the mapping context, not a live pawn. */
export const UNREAL_BINDING_TRIGGERS = [
  'Started',
  'Ongoing',
  'Triggered',
  'Completed',
  'Canceled',
  'Pressed',
  'Released',
  'Down',
  'Pulse',
  'Hold',
  'Tap',
  'Chord',
  'Combo',
  'Analog',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_BINDING_CENSUS = [
  { name: 'EnhancedInput', slug: 'enhanced-input-in-unreal-engine' },
  { name: 'Input', slug: 'input' },
  { name: 'Pawn', slug: 'pawn-in-unreal-engine' },
  { name: 'PlayerController', slug: 'player-controllers-in-unreal-engine' },
  { name: 'GameplayFramework', slug: 'gameplay-framework' },
  { name: 'CharacterMovement', slug: 'setting-up-character-movement' },
  { name: 'UMG', slug: 'umg-slate-in-unreal-engine' },
  { name: 'RawInput', slug: 'rawinput-plugin-in-unreal-engine' },
] as const

/** BindingPoint methods. Map the context, never occupy a pawn. */
export const UNREAL_BINDING_METHODS = [
  'Bind',
  'Map',
  'Consume',
  'Trigger',
  'Cite',
] as const

/** Inner tetra — keyboard, mouse, gamepad, touch. Pixel Streaming tracks. */
export const UNREAL_BINDING_TRACKS = ['Keyboard', 'Mouse', 'Gamepad', 'Touch'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal bindings. Mapper empty. Pixel Streaming opens this origin. */
export const qpuUnrealBindingsOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/mapping', `${ORIGIN}/`).href
  const triggers = UNREAL_BINDING_TRIGGERS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_BINDING_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_BINDING_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_BINDING_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const mapper = { name: 'Mapper' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    triggers.length === VE_FACES &&
    triggers.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    mapper.seat === 'empty' &&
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
    product: 'Unreal bindings',
    kind: 'mapping' as const,
    holds,
    seat: qpuSeatOf().seat,
    mapper,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    triggers,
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

export const qpuUnrealBindingsHolds = (m = qpuUnrealBindingsOf()): boolean =>
  m.holds === true &&
  m.kind === 'mapping' &&
  m.seat === 'empty' &&
  m.mapper.seat === 'empty' &&
  m.triggers[0]!.name === 'Started' &&
  m.triggers[0]!.plugin === 'Rendering' &&
  m.census[0]!.slug === 'enhanced-input-in-unreal-engine' &&
  m.methods[0]!.point === 'CPU' &&
  m.tracks[0]!.name === 'Keyboard' &&
  new URL(m.streaming.href).pathname === '/mapping'
