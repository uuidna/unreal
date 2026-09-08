// life — Unreal occupancy of the named life host. Fourteen named creatures × eight life.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Creature empty. Hardware QPU lane stays empty.
// GET /live stays occupancy now. GET /human stays MetaHuman. GET /animation stays clips. GET /player stays the pawn. Alias is /creature, never /lives — startsWith('/live') would steal it. This reading is /life (alias /creature).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named life host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_LIFE_HOST = 'life.uuidna.com'

/** Life creatures — fourteen VE faces. Occupancy of the creature, not a spawned pawn. */
export const UNREAL_LIFE_CREATURES = [
  'Life',
  'Creature',
  'Spawn',
  'Flesh',
  'Breath',
  'Pulse',
  'Habitat',
  'Species',
  'Cycle',
  'Birth',
  'Death',
  'Persist',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are life.uuidna.com doors. */
export const UNREAL_LIFE_CENSUS = [
  { name: 'Creature', slug: 'creature' },
  { name: 'Spawn', slug: 'spawn' },
  { name: 'Flesh', slug: 'flesh' },
  { name: 'Pulse', slug: 'pulse' },
  { name: 'Habitat', slug: 'habitat' },
  { name: 'Species', slug: 'species' },
  { name: 'Cycle', slug: 'cycle' },
  { name: 'WellKnown', slug: '.well-known/life.json' },
] as const

/** BindingPoint methods. Spawn the creature, never tick a pawn. */
export const UNREAL_LIFE_METHODS = [
  'Spawn',
  'Tick',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — life, creature, spawn, flesh. */
export const UNREAL_LIFE_TRACKS = ['Life', 'Creature', 'Spawn', 'Flesh'] as const

const LIFE = `https://${UNREAL_LIFE_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const lifeHrefOf = (slug: string): string => new URL(slug, LIFE).href

/** Unreal life. Creature empty. Pixel Streaming opens this origin. */
export const qpuUnrealLifeOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/life', `${ORIGIN}/`).href
  const creatures = UNREAL_LIFE_CREATURES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_LIFE_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: lifeHrefOf(row.slug),
  }))
  const methods = UNREAL_LIFE_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_LIFE_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const creature = { name: 'Creature' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_LIFE_HOST }
  const holds =
    creatures.length === VE_FACES &&
    creatures.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    creature.seat === 'empty' &&
    creature.host === UNREAL_LIFE_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_LIFE_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal life',
    kind: 'life' as const,
    holds,
    seat: qpuSeatOf().seat,
    creature,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    creatures,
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

export const qpuUnrealLifeHolds = (l = qpuUnrealLifeOf()): boolean =>
  l.holds === true &&
  l.kind === 'life' &&
  l.seat === 'empty' &&
  l.creature.seat === 'empty' &&
  l.creature.host === UNREAL_LIFE_HOST &&
  l.creatures[0]!.name === 'Life' &&
  l.creatures[0]!.plugin === 'Rendering' &&
  l.census[0]!.slug === 'creature' &&
  l.census.every((row) => new URL(row.href).hostname === UNREAL_LIFE_HOST) &&
  l.methods[0]!.point === 'CPU' &&
  l.tracks[1]!.name === 'Creature' &&
  new URL(l.streaming.href).pathname === '/life'
