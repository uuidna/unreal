// challenges — Unreal occupancy of quests, trials, and seasonal objectives. Fourteen named trials × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Quest empty. Hardware QPU lane stays empty.
// GET /battle stays GAS combat. GET /tournament stays the ladder. GET /academy stays courses. This reading is /challenges (alias /quests).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Challenge trials — fourteen VE faces. Occupancy of the quest, not a live objective. */
export const UNREAL_CHALLENGE_TRIALS = [
  'Challenge',
  'Quest',
  'Trial',
  'Objective',
  'Reward',
  'Daily',
  'Weekly',
  'Season',
  'Streak',
  'Rank',
  'Progress',
  'Unlock',
  'Trophy',
  'Ledger',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_CHALLENGE_CENSUS = [
  { name: 'GAS', slug: 'gameplay-ability-system-for-unreal-engine' },
  { name: 'Lyra', slug: 'lyra-sample-game-in-unreal-engine' },
  { name: 'Achievements', slug: 'achievements-in-unreal-engine' },
  { name: 'Framework', slug: 'game-framework-in-unreal-engine' },
  { name: 'Cues', slug: 'gameplay-cues-in-unreal-engine' },
  { name: 'Save', slug: 'saving-and-loading-your-game-in-unreal-engine' },
  { name: 'Online', slug: 'online-subsystem-in-unreal-engine' },
  { name: 'CommonUI', slug: 'common-ui-in-unreal-engine' },
] as const

/** BindingPoint methods. Trial the sheet, never award a live objective. */
export const UNREAL_CHALLENGE_METHODS = [
  'Trial',
  'Score',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — quest, trial, season, reward. */
export const UNREAL_CHALLENGE_TRACKS = ['Quest', 'Trial', 'Season', 'Reward'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal challenges. Quest empty. Pixel Streaming opens this origin. */
export const qpuUnrealChallengesOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/challenges', `${ORIGIN}/`).href
  const trials = UNREAL_CHALLENGE_TRIALS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_CHALLENGE_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_CHALLENGE_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_CHALLENGE_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const quest = { name: 'Quest' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    trials.length === VE_FACES &&
    trials.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    quest.seat === 'empty' &&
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
    product: 'Unreal challenges',
    kind: 'challenges' as const,
    holds,
    seat: qpuSeatOf().seat,
    quest,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    trials,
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

export const qpuUnrealChallengesHolds = (c = qpuUnrealChallengesOf()): boolean =>
  c.holds === true &&
  c.kind === 'challenges' &&
  c.seat === 'empty' &&
  c.quest.seat === 'empty' &&
  c.trials[0]!.name === 'Challenge' &&
  c.trials[0]!.plugin === 'Rendering' &&
  c.census[0]!.slug === 'gameplay-ability-system-for-unreal-engine' &&
  c.methods[0]!.point === 'CPU' &&
  c.tracks[2]!.name === 'Season' &&
  new URL(c.streaming.href).pathname === '/challenges'
