// games — Unreal occupancy of game titles, modes, and matches. Fourteen named titles × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Title empty. Hardware QPU lane stays empty.
// GET /apps stays sample templates. GET /products stays the apps alias. GET /battle stays GAS. GET /worlds stays levels. GET /player stays the pawn. GET /tournament stays the ladder. This reading is /games (alias /titles).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Game titles — fourteen VE faces. Occupancy of the shelf, not a running match. */
export const UNREAL_GAME_TITLES = [
  'Game',
  'Title',
  'Genre',
  'Mode',
  'Match',
  'Campaign',
  'Arcade',
  'Lyra',
  'Shooter',
  'Racing',
  'Puzzle',
  'Sandbox',
  'Archive',
  'Cite',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_GAME_CENSUS = [
  { name: 'Lyra', slug: 'lyra-sample-game-in-unreal-engine' },
  { name: 'GameMode', slug: 'game-mode-in-unreal-engine' },
  { name: 'Pawn', slug: 'pawns-in-unreal-engine' },
  { name: 'HUD', slug: 'hud-in-unreal-engine' },
  { name: 'Save', slug: 'saving-and-loading-in-unreal-engine' },
  { name: 'Session', slug: 'online-sessions-in-unreal-engine' },
  { name: 'Match', slug: 'multiplayer-in-unreal-engine' },
  { name: 'UEFN', slug: 'unreal-editor-for-fortnite-in-unreal-engine' },
] as const

/** BindingPoint methods. Shelf the title, never start a live match. */
export const UNREAL_GAME_METHODS = [
  'Shelf',
  'Match',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — game, mode, match, save. */
export const UNREAL_GAME_TRACKS = ['Game', 'Mode', 'Match', 'Save'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal games. Title empty. Pixel Streaming opens this origin. */
export const qpuUnrealGamesOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/games', `${ORIGIN}/`).href
  const titles = UNREAL_GAME_TITLES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_GAME_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_GAME_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_GAME_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const title = { name: 'Title' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    titles.length === VE_FACES &&
    titles.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    title.seat === 'empty' &&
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
    product: 'Unreal games',
    kind: 'games' as const,
    holds,
    seat: qpuSeatOf().seat,
    title,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    titles,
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

export const qpuUnrealGamesHolds = (g = qpuUnrealGamesOf()): boolean =>
  g.holds === true &&
  g.kind === 'games' &&
  g.seat === 'empty' &&
  g.title.seat === 'empty' &&
  g.titles[0]!.name === 'Game' &&
  g.titles[0]!.plugin === 'Rendering' &&
  g.census[0]!.slug === 'lyra-sample-game-in-unreal-engine' &&
  g.methods[0]!.point === 'CPU' &&
  g.tracks[2]!.name === 'Match' &&
  new URL(g.streaming.href).pathname === '/games'
