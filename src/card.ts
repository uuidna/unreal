// card — Unreal occupancy of Paper2D, CommonUI, and widget cards. Fourteen named ranks × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Deck empty. Hardware QPU lane stays empty.
// GET /og stays the Open Graph hero. GET /design stays UMG layout. GET /chess stays the board. This reading is /card (alias /deck).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Card ranks — fourteen VE faces. Occupancy of the deck, not a dealt hand. */
export const UNREAL_CARD_RANKS = [
  'Card',
  'Deck',
  'Hand',
  'Suit',
  'Rank',
  'Face',
  'Back',
  'Shuffle',
  'Deal',
  'Draw',
  'Discard',
  'Table',
  'Slot',
  'Tile',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_CARD_CENSUS = [
  { name: 'Paper2D', slug: 'paper-2d-in-unreal-engine' },
  { name: 'CommonUI', slug: 'common-ui-in-unreal-engine' },
  { name: 'UMG', slug: 'umg-user-interface' },
  { name: 'WidgetBlueprint', slug: 'widget-blueprints-in-unreal-engine' },
  { name: 'Slate', slug: 'slate-user-interface-framework-for-unreal-engine' },
  { name: 'HUD', slug: 'heads-up-display-in-unreal-engine' },
  { name: 'Sprites', slug: 'paper-2d-sprites-in-unreal-engine' },
  { name: 'Textures', slug: 'textures-in-unreal-engine' },
] as const

/** BindingPoint methods. Deal the sheet, never play a hand. */
export const UNREAL_CARD_METHODS = [
  'Deal',
  'Draw',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — deck, hand, suit, tile. */
export const UNREAL_CARD_TRACKS = ['Deck', 'Hand', 'Suit', 'Tile'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal card. Deck empty. Pixel Streaming opens this origin. */
export const qpuUnrealCardOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/card', `${ORIGIN}/`).href
  const ranks = UNREAL_CARD_RANKS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_CARD_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_CARD_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_CARD_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const deck = { name: 'Deck' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    ranks.length === VE_FACES &&
    ranks.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    deck.seat === 'empty' &&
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
    product: 'Unreal card',
    kind: 'card' as const,
    holds,
    seat: qpuSeatOf().seat,
    deck,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    ranks,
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

export const qpuUnrealCardHolds = (c = qpuUnrealCardOf()): boolean =>
  c.holds === true &&
  c.kind === 'card' &&
  c.seat === 'empty' &&
  c.deck.seat === 'empty' &&
  c.ranks[0]!.name === 'Card' &&
  c.ranks[0]!.plugin === 'Rendering' &&
  c.census[0]!.slug === 'paper-2d-in-unreal-engine' &&
  c.methods[0]!.point === 'CPU' &&
  c.tracks[2]!.name === 'Suit' &&
  new URL(c.streaming.href).pathname === '/card'
