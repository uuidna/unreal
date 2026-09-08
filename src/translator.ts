// translator — Unreal occupancy of the localization dashboard and cultures. Fourteen named cultures × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Culture empty. Hardware QPU lane stays empty.
// GET /literature stays narrative. This reading is /translator (alias /locale).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Localization cultures — fourteen VE faces. Occupancy of the dashboard, not a translated string. */
export const UNREAL_TRANSLATOR_CULTURES = [
  'Culture',
  'Gather',
  'PO',
  'Archive',
  'Dashboard',
  'Namespace',
  'Key',
  'Native',
  'Target',
  'Plural',
  'Gender',
  'ICU',
  'Polyglot',
  'Compile',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_TRANSLATOR_CENSUS = [
  { name: 'Dashboard', slug: 'localization-dashboard-in-unreal-engine' },
  { name: 'Gather', slug: 'gathering-text-in-unreal-engine' },
  { name: 'Pipeline', slug: 'localization-pipeline-in-unreal-engine' },
  { name: 'Cultures', slug: 'cultures-in-unreal-engine' },
  { name: 'I18n', slug: 'internationalization-in-unreal-engine' },
  { name: 'PO', slug: 'po-files-in-unreal-engine' },
  { name: 'ICU', slug: 'icu-in-unreal-engine' },
  { name: 'Translate', slug: 'translating-projects-in-unreal-engine' },
] as const

/** BindingPoint methods. Gather the sheet, never emit a translated string. */
export const UNREAL_TRANSLATOR_METHODS = [
  'Gather',
  'Translate',
  'Compile',
  'Cook',
  'Cite',
] as const

/** Inner tetra — native, target, culture, key. */
export const UNREAL_TRANSLATOR_TRACKS = ['Native', 'Target', 'Culture', 'Key'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal translator. Culture empty. Pixel Streaming opens this origin. */
export const qpuUnrealTranslatorOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/translator', `${ORIGIN}/`).href
  const cultures = UNREAL_TRANSLATOR_CULTURES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_TRANSLATOR_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_TRANSLATOR_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_TRANSLATOR_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const culture = { name: 'Culture' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    cultures.length === VE_FACES &&
    cultures.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    culture.seat === 'empty' &&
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
    product: 'Unreal translator',
    kind: 'translator' as const,
    holds,
    seat: qpuSeatOf().seat,
    culture,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    cultures,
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

export const qpuUnrealTranslatorHolds = (t = qpuUnrealTranslatorOf()): boolean =>
  t.holds === true &&
  t.kind === 'translator' &&
  t.seat === 'empty' &&
  t.culture.seat === 'empty' &&
  t.cultures[0]!.name === 'Culture' &&
  t.cultures[0]!.plugin === 'Rendering' &&
  t.census[0]!.slug === 'localization-dashboard-in-unreal-engine' &&
  t.methods[0]!.point === 'CPU' &&
  t.tracks[2]!.name === 'Culture' &&
  new URL(t.streaming.href).pathname === '/translator'
