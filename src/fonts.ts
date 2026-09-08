// fonts — Unreal occupancy of Slate/UMG composite fonts and font faces. Fourteen named typefaces × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Type empty. Hardware QPU lane stays empty.
// GET /face/N stays vector-equilibrium faces. GET /art stays lookdev. GET /design stays UMG layout. GET /speech stays visemes. This reading is /fonts (alias /typeface).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Typefaces — fourteen VE faces. Occupancy of the typeface, not a drawn glyph. */
export const UNREAL_FONT_FACES = [
  'Font',
  'Family',
  'Composite',
  'Fallback',
  'Hint',
  'Kerning',
  'Shaper',
  'Atlas',
  'Material',
  'UMG',
  'Slate',
  'Subtitle',
  'Archive',
  'Cite',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_FONT_CENSUS = [
  { name: 'Fonts', slug: 'fonts-in-unreal-engine' },
  { name: 'Composite', slug: 'composite-fonts-in-unreal-engine' },
  { name: 'Assets', slug: 'font-assets-in-unreal-engine' },
  { name: 'Faces', slug: 'font-face-assets-in-unreal-engine' },
  { name: 'UMG', slug: 'umg-text-widgets-in-unreal-engine' },
  { name: 'Slate', slug: 'slate-fonts-in-unreal-engine' },
  { name: 'Shaper', slug: 'text-shaping-in-unreal-engine' },
  { name: 'Rendering', slug: 'text-rendering-in-unreal-engine' },
] as const

/** BindingPoint methods. Shape the typeface, never draw a glyph. */
export const UNREAL_FONT_METHODS = [
  'Shape',
  'Fallback',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — font, composite, shaper, umg. */
export const UNREAL_FONT_TRACKS = ['Font', 'Composite', 'Shaper', 'UMG'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal fonts. Type empty. Pixel Streaming opens this origin. */
export const qpuUnrealFontsOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/fonts', `${ORIGIN}/`).href
  const typefaces = UNREAL_FONT_FACES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_FONT_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_FONT_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_FONT_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const type = { name: 'Type' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    typefaces.length === VE_FACES &&
    typefaces.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    type.seat === 'empty' &&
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
    product: 'Unreal fonts',
    kind: 'fonts' as const,
    holds,
    seat: qpuSeatOf().seat,
    type,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    typefaces,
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

export const qpuUnrealFontsHolds = (f = qpuUnrealFontsOf()): boolean =>
  f.holds === true &&
  f.kind === 'fonts' &&
  f.seat === 'empty' &&
  f.type.seat === 'empty' &&
  f.typefaces[0]!.name === 'Font' &&
  f.typefaces[0]!.plugin === 'Rendering' &&
  f.census[0]!.slug === 'fonts-in-unreal-engine' &&
  f.methods[0]!.point === 'CPU' &&
  f.tracks[1]!.name === 'Composite' &&
  new URL(f.streaming.href).pathname === '/fonts'
