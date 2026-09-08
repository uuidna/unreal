// literature — Unreal occupancy of narrative, localization, and sequencer text. Fourteen folios × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Page empty. Hardware QPU lane stays empty.
// GET /poems stays the combinatorial book. This reading is /literature (alias /narrative).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Narrative folios — fourteen VE faces. Occupancy of the page, not a written book. */
export const UNREAL_LITERATURE_FOLIOS = [
  'Dialogue',
  'Localization',
  'Sequencer',
  'Cinematic',
  'Subtitle',
  'StringTable',
  'Narrative',
  'Quest',
  'Character',
  'VoiceOver',
  'Caption',
  'Translation',
  'Folio',
  'Script',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_LITERATURE_CENSUS = [
  { name: 'Localization', slug: 'localization-in-unreal-engine' },
  { name: 'Text', slug: 'text-localization-in-unreal-engine' },
  { name: 'StringTables', slug: 'string-tables-in-unreal-engine' },
  { name: 'Sequencer', slug: 'sequencer-editor-in-unreal-engine' },
  { name: 'Cinematics', slug: 'cinematics-in-unreal-engine' },
  { name: 'Dialogue', slug: 'dialogue-waves-in-unreal-engine' },
  { name: 'AssetLocale', slug: 'asset-localization-in-unreal-engine' },
  { name: 'Subtitles', slug: 'subtitles-in-unreal-engine' },
] as const

/** BindingPoint methods. Cite the sheet, never write a book. */
export const UNREAL_LITERATURE_METHODS = [
  'Cite',
  'Localize',
  'Sequence',
  'Name',
  'File',
] as const

/** Inner tetra — dialogue, locale, cinema, text. */
export const UNREAL_LITERATURE_TRACKS = ['Dialogue', 'Locale', 'Cinema', 'Text'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal literature. Page empty. Pixel Streaming opens this origin. */
export const qpuUnrealLiteratureOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/literature', `${ORIGIN}/`).href
  const folios = UNREAL_LITERATURE_FOLIOS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_LITERATURE_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_LITERATURE_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_LITERATURE_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const page = { name: 'Page' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    folios.length === VE_FACES &&
    folios.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    page.seat === 'empty' &&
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
    product: 'Unreal literature',
    kind: 'literature' as const,
    holds,
    seat: qpuSeatOf().seat,
    page,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    folios,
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

export const qpuUnrealLiteratureHolds = (l = qpuUnrealLiteratureOf()): boolean =>
  l.holds === true &&
  l.kind === 'literature' &&
  l.seat === 'empty' &&
  l.page.seat === 'empty' &&
  l.folios[0]!.name === 'Dialogue' &&
  l.folios[0]!.plugin === 'Rendering' &&
  l.census[0]!.slug === 'localization-in-unreal-engine' &&
  l.methods[0]!.point === 'CPU' &&
  l.tracks[2]!.name === 'Cinema' &&
  new URL(l.streaming.href).pathname === '/literature'
