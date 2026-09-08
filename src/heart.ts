// heart — Unreal occupancy of the pulse, ticker, and core beat. Fourteen named chambers × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Pulse empty. Hardware QPU lane stays empty.
// GET /perf stays tick occupancy. GET /fps stays the perf alias. GET /live stays occupancy now. GET /life stays creatures. GET /human stays MetaHuman. Chrome must not startsWith('/he') — that would steal /heart and never /human. This reading is /heart (alias /pulse).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Heart chambers — fourteen VE faces. Occupancy of the beat, not a live heartbeat. */
export const UNREAL_HEART_CHAMBERS = [
  'Heart',
  'Pulse',
  'Beat',
  'Core',
  'Valve',
  'Chamber',
  'Rhythm',
  'Tempo',
  'Cycle',
  'Node',
  'Mirror',
  'Five',
  'Archive',
  'Cite',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_HEART_CENSUS = [
  { name: 'Ticker', slug: 'fticker-in-unreal-engine' },
  { name: 'Timers', slug: 'gameplay-timers-in-unreal-engine' },
  { name: 'Health', slug: 'health-in-unreal-engine' },
  { name: 'Damage', slug: 'damage-in-unreal-engine' },
  { name: 'Core', slug: 'core-redirects-in-unreal-engine' },
  { name: 'Loop', slug: 'game-thread-in-unreal-engine' },
  { name: 'Clock', slug: 'world-settings-in-unreal-engine' },
  { name: 'Beat', slug: 'audio-in-unreal-engine' },
] as const

/** BindingPoint methods. Pulse the sheet, never sample a live beat. */
export const UNREAL_HEART_METHODS = [
  'Pulse',
  'Beat',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — heart, pulse, beat, core. */
export const UNREAL_HEART_TRACKS = ['Heart', 'Pulse', 'Beat', 'Core'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal heart. Pulse empty. Pixel Streaming opens this origin. */
export const qpuUnrealHeartOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/heart', `${ORIGIN}/`).href
  const chambers = UNREAL_HEART_CHAMBERS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_HEART_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_HEART_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_HEART_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const pulse = { name: 'Pulse' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    chambers.length === VE_FACES &&
    chambers.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    pulse.seat === 'empty' &&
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
    product: 'Unreal heart',
    kind: 'heart' as const,
    holds,
    seat: qpuSeatOf().seat,
    pulse,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    chambers,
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

export const qpuUnrealHeartHolds = (h = qpuUnrealHeartOf()): boolean =>
  h.holds === true &&
  h.kind === 'heart' &&
  h.seat === 'empty' &&
  h.pulse.seat === 'empty' &&
  h.chambers[0]!.name === 'Heart' &&
  h.chambers[0]!.plugin === 'Rendering' &&
  h.census[0]!.slug === 'fticker-in-unreal-engine' &&
  h.methods[0]!.point === 'CPU' &&
  h.tracks[2]!.name === 'Beat' &&
  new URL(h.streaming.href).pathname === '/heart'
