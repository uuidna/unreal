// gold — Unreal occupancy of the named gold host. Fourteen named veins × eight mine.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Vein empty. Hardware QPU lane stays empty.
// GET /graph stays nodes. GET /audit and GET /ledger stay the named audit. GET /og stays the Open Graph hero. GET /card stays the deck. This reading is /gold (alias /ore).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named gold host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_GOLD_HOST = 'mine.uuidna.com'

/** Gold veins — fourteen VE faces. Occupancy of the vein, not a minted coin. */
export const UNREAL_GOLD_VEINS = [
  'Gold',
  'Ore',
  'Vein',
  'Ingot',
  'Bullion',
  'Karat',
  'Assay',
  'Vault',
  'Dust',
  'Nugget',
  'Leaf',
  'Crown',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are mine.uuidna.com doors. */
export const UNREAL_GOLD_CENSUS = [
  { name: 'Ore', slug: 'ore' },
  { name: 'Vein', slug: 'vein' },
  { name: 'Ingot', slug: 'ingot' },
  { name: 'Bullion', slug: 'bullion' },
  { name: 'Karat', slug: 'karat' },
  { name: 'Assay', slug: 'assay' },
  { name: 'Vault', slug: 'vault' },
  { name: 'WellKnown', slug: '.well-known/gold.json' },
] as const

/** BindingPoint methods. Assay the vein, never mint a coin. */
export const UNREAL_GOLD_METHODS = [
  'Assay',
  'Tick',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — gold, ore, vein, ingot. */
export const UNREAL_GOLD_TRACKS = ['Gold', 'Ore', 'Vein', 'Ingot'] as const

const GOLD = `https://${UNREAL_GOLD_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const goldHrefOf = (slug: string): string => new URL(slug, GOLD).href

/** Unreal gold. Vein empty. Pixel Streaming opens this origin. */
export const qpuUnrealGoldOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/gold', `${ORIGIN}/`).href
  const veins = UNREAL_GOLD_VEINS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_GOLD_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: goldHrefOf(row.slug),
  }))
  const methods = UNREAL_GOLD_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_GOLD_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const vein = { name: 'Vein' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_GOLD_HOST }
  const holds =
    veins.length === VE_FACES &&
    veins.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    vein.seat === 'empty' &&
    vein.host === UNREAL_GOLD_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_GOLD_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal gold',
    kind: 'gold' as const,
    holds,
    seat: qpuSeatOf().seat,
    vein,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    veins,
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

export const qpuUnrealGoldHolds = (g = qpuUnrealGoldOf()): boolean =>
  g.holds === true &&
  g.kind === 'gold' &&
  g.seat === 'empty' &&
  g.vein.seat === 'empty' &&
  g.vein.host === UNREAL_GOLD_HOST &&
  g.veins[0]!.name === 'Gold' &&
  g.veins[0]!.plugin === 'Rendering' &&
  g.census[0]!.slug === 'ore' &&
  g.census.every((row) => new URL(row.href).hostname === UNREAL_GOLD_HOST) &&
  g.methods[0]!.point === 'CPU' &&
  g.tracks[1]!.name === 'Ore' &&
  new URL(g.streaming.href).pathname === '/gold'
