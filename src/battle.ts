// battle — Unreal occupancy of GAS combat, weapons, and Lyra. Fourteen named arenas × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Arena empty. Hardware QPU lane stays empty.
// GET /tournament stays the ladder. GET /player stays Pixel Streaming. This reading is /battle (alias /combat).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Combat arenas — fourteen VE faces. Occupancy of GAS, not a live match. */
export const UNREAL_BATTLE_ARENAS = [
  'Combat',
  'Damage',
  'Health',
  'Weapon',
  'Ability',
  'GAS',
  'Targeting',
  'Team',
  'Spawn',
  'Respawn',
  'Kill',
  'Score',
  'Cover',
  'Arena',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_BATTLE_CENSUS = [
  { name: 'GAS', slug: 'gameplay-ability-system-for-unreal-engine' },
  { name: 'Lyra', slug: 'lyra-sample-game-in-unreal-engine' },
  { name: 'Damage', slug: 'damage-in-unreal-engine' },
  { name: 'Weapons', slug: 'weapons-in-unreal-engine' },
  { name: 'Targeting', slug: 'gameplay-targeting-system-in-unreal-engine' },
  { name: 'Teams', slug: 'teams-in-unreal-engine' },
  { name: 'Character', slug: 'characters-in-unreal-engine' },
  { name: 'Shooter', slug: 'shooter-game-in-unreal-engine' },
] as const

/** BindingPoint methods. Fight the sheet, never run a live match. */
export const UNREAL_BATTLE_METHODS = [
  'Fight',
  'Spawn',
  'Score',
  'Cook',
  'Cite',
] as const

/** Inner tetra — ability, weapon, team, arena. */
export const UNREAL_BATTLE_TRACKS = ['Ability', 'Weapon', 'Team', 'Arena'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal battle. Arena empty. Pixel Streaming opens this origin. */
export const qpuUnrealBattleOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/battle', `${ORIGIN}/`).href
  const arenas = UNREAL_BATTLE_ARENAS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_BATTLE_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_BATTLE_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_BATTLE_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const arena = { name: 'Arena' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    arenas.length === VE_FACES &&
    arenas.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    arena.seat === 'empty' &&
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
    product: 'Unreal battle',
    kind: 'battle' as const,
    holds,
    seat: qpuSeatOf().seat,
    arena,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    arenas,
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

export const qpuUnrealBattleHolds = (b = qpuUnrealBattleOf()): boolean =>
  b.holds === true &&
  b.kind === 'battle' &&
  b.seat === 'empty' &&
  b.arena.seat === 'empty' &&
  b.arenas[0]!.name === 'Combat' &&
  b.arenas[0]!.plugin === 'Rendering' &&
  b.census[0]!.slug === 'gameplay-ability-system-for-unreal-engine' &&
  b.methods[0]!.point === 'CPU' &&
  b.tracks[2]!.name === 'Team' &&
  new URL(b.streaming.href).pathname === '/battle'
