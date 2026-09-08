// teams — Unreal occupancy of fourteen named teams. Fourteen VE faces × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Roster empty. Hardware QPU lane stays empty.
// GET /squad stays lineup positions. GET /lineup stays the squad alias. GET /games stays titles. GET /battle stays GAS. GET /player stays the pawn. GET /tournament stays the ladder. Chrome must not startsWith('/te') — that steals /teams and /theorems. This reading is /teams (alias /factions).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named teams — fourteen VE faces. Occupancy of the roster, not a live match. */
export const UNREAL_TEAM_SIDES = [
  'Team',
  'Side',
  'Faction',
  'Alliance',
  'Clan',
  'Party',
  'Home',
  'Away',
  'Red',
  'Blue',
  'Alpha',
  'Bravo',
  'Archive',
  'Cite',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_TEAM_CENSUS = [
  { name: 'Teams', slug: 'teams-in-unreal-engine' },
  { name: 'TeamId', slug: 'team-id-in-unreal-engine' },
  { name: 'Lyra', slug: 'lyra-teams-in-unreal-engine' },
  { name: 'Faction', slug: 'factions-in-unreal-engine' },
  { name: 'Party', slug: 'parties-in-unreal-engine' },
  { name: 'Score', slug: 'team-scores-in-unreal-engine' },
  { name: 'Spawn', slug: 'team-spawns-in-unreal-engine' },
  { name: 'Alliance', slug: 'alliances-in-unreal-engine' },
] as const

/** BindingPoint methods. Join the roster, never start a live match. */
export const UNREAL_TEAM_METHODS = [
  'Join',
  'Leave',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — team, side, faction, roster. */
export const UNREAL_TEAM_TRACKS = ['Team', 'Side', 'Faction', 'Roster'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal teams. Roster empty. Pixel Streaming opens this origin. */
export const qpuUnrealTeamsOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/teams', `${ORIGIN}/`).href
  const sides = UNREAL_TEAM_SIDES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_TEAM_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_TEAM_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_TEAM_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const roster = { name: 'Roster' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    sides.length === VE_FACES &&
    sides.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    roster.seat === 'empty' &&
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
    product: 'Unreal teams',
    kind: 'teams' as const,
    holds,
    seat: qpuSeatOf().seat,
    roster,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    sides,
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

export const qpuUnrealTeamsHolds = (t = qpuUnrealTeamsOf()): boolean =>
  t.holds === true &&
  t.kind === 'teams' &&
  t.seat === 'empty' &&
  t.roster.seat === 'empty' &&
  t.sides[0]!.name === 'Team' &&
  t.sides[0]!.plugin === 'Rendering' &&
  t.census[0]!.slug === 'teams-in-unreal-engine' &&
  t.methods[0]!.point === 'CPU' &&
  t.tracks[2]!.name === 'Faction' &&
  t.sides.length === VE_FACES &&
  new URL(t.streaming.href).pathname === '/teams'
