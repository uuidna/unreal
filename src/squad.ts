// squad — Unreal occupancy of tournament player roles. Fourteen named positions × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Position empty. Hardware QPU lane stays empty.
// GET /player stays Pixel Streaming. GET /tournament stays the ladder. GET /roles stays ENetRole. GET /battle stays GAS. GET /design stays UMG. This reading is /squad (alias /lineup).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Tournament positions — fourteen VE faces. Occupancy of the lineup, not a possessed pawn. */
export const UNREAL_SQUAD_POSITIONS = [
  'Assault',
  'Support',
  'Sniper',
  'Midfield',
  'Captain',
  'Defense',
  'Flag',
  'Carrier',
  'Spectator',
  'Bot',
  'Red',
  'Blue',
  'Archive',
  'Cite',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_SQUAD_CENSUS = [
  { name: 'CTF', slug: 'capture-the-flag-in-unreal-engine' },
  { name: 'DeathMatch', slug: 'deathmatch-in-unreal-engine' },
  { name: 'Domination', slug: 'domination-in-unreal-engine' },
  { name: 'Assault', slug: 'assault-in-unreal-engine' },
  { name: 'LMS', slug: 'last-man-standing-in-unreal-engine' },
  { name: 'Bots', slug: 'ai-bots-in-unreal-engine' },
  { name: 'Spectator', slug: 'spectators-in-unreal-engine' },
  { name: 'Teams', slug: 'team-deathmatch-in-unreal-engine' },
] as const

/** BindingPoint methods. Assign the lineup, never possess a pawn. */
export const UNREAL_SQUAD_METHODS = [
  'Assign',
  'Swap',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — assault, support, red, blue. */
export const UNREAL_SQUAD_TRACKS = ['Assault', 'Support', 'Red', 'Blue'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal tournament player roles. Position empty. Pixel Streaming opens this origin. */
export const qpuUnrealSquadOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/squad', `${ORIGIN}/`).href
  const positions = UNREAL_SQUAD_POSITIONS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_SQUAD_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_SQUAD_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_SQUAD_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const position = { name: 'Position' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    positions.length === VE_FACES &&
    positions.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    position.seat === 'empty' &&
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
    product: 'Unreal tournament player roles',
    kind: 'squad' as const,
    holds,
    seat: qpuSeatOf().seat,
    position,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    positions,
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

export const qpuUnrealSquadHolds = (s = qpuUnrealSquadOf()): boolean =>
  s.holds === true &&
  s.kind === 'squad' &&
  s.seat === 'empty' &&
  s.position.seat === 'empty' &&
  s.positions[0]!.name === 'Assault' &&
  s.positions[0]!.plugin === 'Rendering' &&
  s.census[0]!.slug === 'capture-the-flag-in-unreal-engine' &&
  s.methods[0]!.point === 'CPU' &&
  s.tracks[2]!.name === 'Red' &&
  new URL(s.streaming.href).pathname === '/squad'
