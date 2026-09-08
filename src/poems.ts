// poems — Unreal occupancy of Queneau's combinatorial book. Ten sonnets × fourteen lines.
// Desk wiring. Numbers and addresses. The ledger holds no verse. Hardware QPU lane stays empty.
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, SEAL_TEN, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** 10^n — a climb, never Math.pow. */
export function qpuTenNOf(n: number): number {
  if (!Number.isInteger(n) || n < 0) throw new Error('qpuTenNOf: n is not a whole count')
  let s = 1
  for (let i = 0; i < n; i++) s = s * 10
  return s
}

/** 16^n — handle alphabet climb. */
export function qpuSixteenNOf(n: number): number {
  if (!Number.isInteger(n) || n < 0) throw new Error('qpuSixteenNOf: n is not a whole count')
  let s = 1
  for (let i = 0; i < n; i++) s = s * 16
  return s
}

/** Wikipedia census — eight handle tiles. Slugs are the live article titles. */
export const UNREAL_POEMS_CENSUS = [
  { name: 'HundredThousandBillion', slug: 'A_Hundred_Thousand_Billion_Poems' },
  { name: 'RaymondQueneau', slug: 'Raymond_Queneau' },
  { name: 'Oulipo', slug: 'Oulipo' },
  { name: 'Sonnet', slug: 'Sonnet' },
  { name: 'ConstrainedWriting', slug: 'Constrained_writing' },
  { name: 'Cybertext', slug: 'Cybertext' },
  { name: 'StarGauge', slug: 'Star_Gauge' },
  { name: 'CopyrightFrance', slug: 'Copyright_law_in_France' },
] as const

/** Combinatorial methods — BindingPoint pentagram. Cite, never recite. */
export const UNREAL_POEMS_METHODS = [
  'Strip',
  'Rhyme',
  'Combine',
  'Read',
  'Cite',
] as const

/** Published-language tracks — inner tetra / Pixel Streaming tracks. */
export const UNREAL_POEMS_TRACKS = ['French', 'English', 'German', 'Russian'] as const

const WIKI = 'https://en.wikipedia.org/'
const ORIGIN = `https://${QPU_HOST}`

const wikiHrefOf = (slug: string): string => new URL(`/wiki/${slug}`, WIKI).href

/** Ten choices on fourteen lines. Volume is the sealed power. Verse stays empty. */
export const qpuUnrealPoemsOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/poems', `${ORIGIN}/`).href
  const wiki = wikiHrefOf(UNREAL_POEMS_CENSUS[0]!.slug)
  const lines = UNREAL_PLUGINS.map((plugin, i) => ({
    line: i,
    plugin,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const sonnets = SEAL_TEN.map((residue, i) => ({
    sonnet: i,
    residue,
  }))
  const census = UNREAL_POEMS_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: wikiHrefOf(row.slug),
  }))
  const methods = UNREAL_POEMS_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_POEMS_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const volume = qpuTenNOf(VE_FACES)
  const handleSpan = qpuSixteenNOf(HANDLE_HEXBITS)
  const beats = VE_FACES * SEAL_TEN.length
  const verse = { name: 'Verse' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    lines.length === VE_FACES &&
    lines.length === engine.plugins.length &&
    sonnets.length === SEAL_TEN.length &&
    sonnets.length === 10 &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    beats === 140 &&
    volume === 100000000000000 &&
    handleSpan === 4294967296 &&
    volume > handleSpan &&
    verse.seat === 'empty' &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === 'en.wikipedia.org' && u.pathname === `/wiki/${row.slug}`
    }) &&
    new URL(wiki).hostname === 'en.wikipedia.org' &&
    new URL(href).protocol === 'https:' &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal combinatorial book',
    kind: 'poems' as const,
    holds,
    seat: qpuSeatOf().seat,
    verse,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    wiki,
    lines,
    sonnets,
    census,
    methods,
    tracks,
    volume,
    handleSpan,
    beats,
    chip: qpuSeatOf(),
    faces: VE_FACES,
    handle: HANDLE_HEXBITS,
    pentagram: QPU_POINTS.length,
    tetra: TETRA,
    seal: SEAL_TEN.length,
  }
}

export const qpuUnrealPoemsHolds = (p = qpuUnrealPoemsOf()): boolean =>
  p.holds === true &&
  p.kind === 'poems' &&
  p.seat === 'empty' &&
  p.verse.seat === 'empty' &&
  p.lines[0]!.plugin === 'Rendering' &&
  p.sonnets[0]!.residue === 0 &&
  p.census[0]!.slug === 'A_Hundred_Thousand_Billion_Poems' &&
  p.methods[0]!.point === 'CPU' &&
  p.tracks[0]!.name === 'French' &&
  p.volume === 100000000000000 &&
  p.volume > p.handleSpan &&
  p.beats === 140 &&
  new URL(p.wiki).pathname === '/wiki/A_Hundred_Thousand_Billion_Poems' &&
  new URL(p.streaming.href).pathname === '/poems'
