// design — Unreal occupancy of UMG, Slate, and Common UI. Fourteen named widgets × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Layout empty. Hardware QPU lane stays empty.
// GET /art stays lookdev. GET /look stays art. This reading is /design (alias /ui).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** UI widgets — fourteen VE faces. Occupancy of the layout, not a painted widget. */
export const UNREAL_DESIGN_WIDGETS = [
  'UMG',
  'Slate',
  'CommonUI',
  'Widget',
  'HUD',
  'Style',
  'Theme',
  'Layout',
  'Anchor',
  'DPI',
  'Font',
  'Icon',
  'Palette',
  'Viewport',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_DESIGN_CENSUS = [
  { name: 'UMG', slug: 'umg-ui-designer-for-unreal-engine' },
  { name: 'Slate', slug: 'slate-in-unreal-engine' },
  { name: 'CommonUI', slug: 'common-ui-plugin-in-unreal-engine' },
  { name: 'Widgets', slug: 'widget-blueprints-in-unreal-engine' },
  { name: 'HUD', slug: 'hud-in-unreal-engine' },
  { name: 'DPI', slug: 'dpi-scaling-in-unreal-engine' },
  { name: 'Fonts', slug: 'fonts-in-unreal-engine' },
  { name: 'EditorUtility', slug: 'editor-utility-widgets-in-unreal-engine' },
] as const

/** BindingPoint methods. Layout the sheet, never paint a widget. */
export const UNREAL_DESIGN_METHODS = [
  'Layout',
  'Style',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — umg, slate, hud, theme. */
export const UNREAL_DESIGN_TRACKS = ['UMG', 'Slate', 'HUD', 'Theme'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal design. Layout empty. Pixel Streaming opens this origin. */
export const qpuUnrealDesignOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/design', `${ORIGIN}/`).href
  const widgets = UNREAL_DESIGN_WIDGETS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_DESIGN_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_DESIGN_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_DESIGN_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const layout = { name: 'Layout' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    widgets.length === VE_FACES &&
    widgets.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    layout.seat === 'empty' &&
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
    product: 'Unreal design',
    kind: 'design' as const,
    holds,
    seat: qpuSeatOf().seat,
    layout,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    widgets,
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

export const qpuUnrealDesignHolds = (d = qpuUnrealDesignOf()): boolean =>
  d.holds === true &&
  d.kind === 'design' &&
  d.seat === 'empty' &&
  d.layout.seat === 'empty' &&
  d.widgets[0]!.name === 'UMG' &&
  d.widgets[0]!.plugin === 'Rendering' &&
  d.census[0]!.slug === 'umg-ui-designer-for-unreal-engine' &&
  d.methods[0]!.point === 'CPU' &&
  d.tracks[1]!.name === 'Slate' &&
  new URL(d.streaming.href).pathname === '/design'
