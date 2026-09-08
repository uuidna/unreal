// locales — Unreal occupancy of the ICU/CLDR locale catalog. Fourteen named tags × eight Unicode CLDR tiles.
// Desk wiring. Numbers and addresses. Catalog empty. Hardware QPU lane stays empty.
// GET /translator stays the localization dashboard. GET /locale stays translator. This reading is /locales (alias /i18n).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Locale tags — fourteen VE faces. Occupancy of the catalog, not a translated string. */
export const UNREAL_LOCALE_TAGS = [
  'Language',
  'Script',
  'Region',
  'Variant',
  'Calendar',
  'Collation',
  'Currency',
  'Number',
  'Date',
  'Timezone',
  'Plural',
  'Measure',
  'Unit',
  'Catalog',
] as const

/** Unicode CLDR census — eight handle tiles. Slugs are live cldr.unicode.org paths. */
export const UNREAL_LOCALE_CENSUS = [
  { name: 'Index', slug: 'index.html' },
  { name: 'Downloads', slug: 'downloads.html' },
  { name: 'Charts', slug: 'index/charts.html' },
  { name: 'Spec', slug: 'index/cldr-spec.html' },
  { name: 'Dev', slug: 'development.html' },
  { name: 'Maps', slug: 'index/maps.html' },
  { name: 'Collation', slug: 'index/cldr-spec/collation.html' },
  { name: 'Plurals', slug: 'index/cldr-spec/plural-rules.html' },
] as const

/** BindingPoint methods. List the catalog, never emit a translated string. */
export const UNREAL_LOCALE_METHODS = [
  'List',
  'Resolve',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — language, region, calendar, collation. */
export const UNREAL_LOCALE_TRACKS = ['Language', 'Region', 'Calendar', 'Collation'] as const

const CLDR = 'https://cldr.unicode.org/'
const ORIGIN = `https://${QPU_HOST}`
const cldrHrefOf = (slug: string): string => new URL(slug, CLDR).href

/** Unreal locales. Catalog empty. Pixel Streaming opens this origin. */
export const qpuUnrealLocalesOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/locales', `${ORIGIN}/`).href
  const tags = UNREAL_LOCALE_TAGS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_LOCALE_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: cldrHrefOf(row.slug),
  }))
  const methods = UNREAL_LOCALE_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_LOCALE_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const catalog = { name: 'Catalog' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    tags.length === VE_FACES &&
    tags.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    catalog.seat === 'empty' &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === 'cldr.unicode.org' && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal locales',
    kind: 'locales' as const,
    holds,
    seat: qpuSeatOf().seat,
    catalog,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    tags,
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

export const qpuUnrealLocalesHolds = (l = qpuUnrealLocalesOf()): boolean =>
  l.holds === true &&
  l.kind === 'locales' &&
  l.seat === 'empty' &&
  l.catalog.seat === 'empty' &&
  l.tags[0]!.name === 'Language' &&
  l.tags[0]!.plugin === 'Rendering' &&
  l.census[0]!.slug === 'index.html' &&
  l.methods[0]!.point === 'CPU' &&
  l.tracks[2]!.name === 'Calendar' &&
  new URL(l.streaming.href).pathname === '/locales'
