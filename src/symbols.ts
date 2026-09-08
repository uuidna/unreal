// symbols — Unreal occupancy of debug symbols, callstacks, and PDB names. Fourteen named symbols × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Stack empty. Hardware QPU lane stays empty.
// GET /icons stays Slate marks. GET /glyphs stays the icons alias. GET /insights stays Unreal Insights. GET /trace stays Insights. This reading is /symbols (alias /sigils).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Symbol names — fourteen VE faces. Occupancy of the name, not a resolved frame. */
export const UNREAL_SYMBOL_NAMES = [
  'Symbol',
  'Callstack',
  'Frame',
  'PDB',
  'Dwarf',
  'Demangle',
  'Resolve',
  'Module',
  'Offset',
  'Address',
  'Line',
  'File',
  'Archive',
  'Cite',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_SYMBOL_CENSUS = [
  { name: 'Debug', slug: 'debugging-in-unreal-engine' },
  { name: 'Callstack', slug: 'using-callstacks-in-unreal-engine' },
  { name: 'Crash', slug: 'crash-reporter-in-unreal-engine' },
  { name: 'PDB', slug: 'debug-symbols-in-unreal-engine' },
  { name: 'VS', slug: 'visual-studio-setup-in-unreal-engine' },
  { name: 'LLDB', slug: 'debugging-on-linux-in-unreal-engine' },
  { name: 'Module', slug: 'modules-in-unreal-engine' },
  { name: 'Memory', slug: 'memory-debugging-in-unreal-engine' },
] as const

/** BindingPoint methods. Name the symbol, never resolve a live frame. */
export const UNREAL_SYMBOL_METHODS = [
  'Resolve',
  'Demangle',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — symbol, callstack, pdb, module. */
export const UNREAL_SYMBOL_TRACKS = ['Symbol', 'Callstack', 'Pdb', 'Module'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal symbols. Stack empty. Pixel Streaming opens this origin. */
export const qpuUnrealSymbolsOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/symbols', `${ORIGIN}/`).href
  const names = UNREAL_SYMBOL_NAMES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_SYMBOL_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_SYMBOL_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_SYMBOL_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const stack = { name: 'Stack' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    names.length === VE_FACES &&
    names.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    stack.seat === 'empty' &&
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
    product: 'Unreal symbols',
    kind: 'symbols' as const,
    holds,
    seat: qpuSeatOf().seat,
    stack,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    names,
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

export const qpuUnrealSymbolsHolds = (s = qpuUnrealSymbolsOf()): boolean =>
  s.holds === true &&
  s.kind === 'symbols' &&
  s.seat === 'empty' &&
  s.stack.seat === 'empty' &&
  s.names[0]!.name === 'Symbol' &&
  s.names[0]!.plugin === 'Rendering' &&
  s.census[0]!.slug === 'debugging-in-unreal-engine' &&
  s.methods[0]!.point === 'CPU' &&
  s.tracks[2]!.name === 'Pdb' &&
  new URL(s.streaming.href).pathname === '/symbols'
