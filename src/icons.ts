// icons — Unreal occupancy of Slate style sets, editor icons, and UMG brushes. Fourteen named marks × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Icon empty. Hardware QPU lane stays empty.
// GET /art stays lookdev. GET /design stays UMG layout. GET /card stays Paper2D. GET /og stays the hero. This reading is /icons (alias /glyphs).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Icon marks — fourteen VE faces. Occupancy of the style set, not a painted glyph. */
export const UNREAL_ICON_MARKS = [
  'Icon',
  'Brush',
  'Style',
  'Atlas',
  'Sprite',
  'SVG',
  'Texture',
  'Badge',
  'Cursor',
  'Toolbar',
  'Palette',
  'Composite',
  'Archive',
  'Cite',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_ICON_CENSUS = [
  { name: 'SlateStyle', slug: 'slate-style-sets-in-unreal-engine' },
  { name: 'EditorStyle', slug: 'editor-style-in-unreal-engine' },
  { name: 'Brushes', slug: 'slate-brushes-in-unreal-engine' },
  { name: 'Icons', slug: 'slate-icons-in-unreal-engine' },
  { name: 'UMGImage', slug: 'umg-image-widget-in-unreal-engine' },
  { name: 'Atlas', slug: 'texture-atlases-in-unreal-engine' },
  { name: 'Cursor', slug: 'software-cursors-in-unreal-engine' },
  { name: 'Toolbar', slug: 'editor-toolbars-in-unreal-engine' },
] as const

/** BindingPoint methods. Cite the mark, never paint a glyph. */
export const UNREAL_ICON_METHODS = [
  'Cite',
  'Atlas',
  'Cook',
  'Style',
  'Bind',
] as const

/** Inner tetra — icon, brush, atlas, toolbar. */
export const UNREAL_ICON_TRACKS = ['Icon', 'Brush', 'Atlas', 'Toolbar'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal icons. Icon empty. Pixel Streaming opens this origin. */
export const qpuUnrealIconsOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/icons', `${ORIGIN}/`).href
  const marks = UNREAL_ICON_MARKS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_ICON_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_ICON_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_ICON_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const icon = { name: 'Icon' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    marks.length === VE_FACES &&
    marks.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    icon.seat === 'empty' &&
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
    product: 'Unreal icons',
    kind: 'icons' as const,
    holds,
    seat: qpuSeatOf().seat,
    icon,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    marks,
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

export const qpuUnrealIconsHolds = (i = qpuUnrealIconsOf()): boolean =>
  i.holds === true &&
  i.kind === 'icons' &&
  i.seat === 'empty' &&
  i.icon.seat === 'empty' &&
  i.marks[0]!.name === 'Icon' &&
  i.marks[0]!.plugin === 'Rendering' &&
  i.census[0]!.slug === 'slate-style-sets-in-unreal-engine' &&
  i.methods[0]!.point === 'CPU' &&
  i.tracks[2]!.name === 'Atlas' &&
  new URL(i.streaming.href).pathname === '/icons'
