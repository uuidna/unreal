// apps — Unreal occupancy of the sample-template shelf and Epic product host.
// Desk wiring. Numbers and addresses. Studio empty. Hardware QPU lane stays empty.
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Sample templates — fourteen VE faces. Occupancy of the shelf, not a shipped title. */
export const UNREAL_APP_TEMPLATES = [
  'ThirdPerson',
  'FirstPerson',
  'TopDown',
  'SideScroller',
  'Vehicle',
  'HandheldAR',
  'VirtualReality',
  'Blank',
  'Puzzle',
  'Platformer',
  'Flying',
  'Rolling',
  'TwoD',
  'ContentExamples',
] as const

/** Epic product pages — eight handle tiles. Slugs are the live census. */
export const UNREAL_APP_PRODUCTS = [
  { name: 'UnrealEngine', slug: 'unreal-engine' },
  { name: 'Twinmotion', slug: 'twinmotion' },
  { name: 'MetaHuman', slug: 'metahuman' },
  { name: 'RealityScan', slug: 'realityscan' },
  { name: 'PixelStreaming', slug: 'pixel-streaming' },
  { name: 'Download', slug: 'download' },
  { name: 'Features', slug: 'features' },
  { name: 'Learn', slug: 'learn' },
] as const

/** Unreal Automation Tool methods — BindingPoint pentagram. Cook the shelf, never a store listing. */
export const UNREAL_APP_METHODS = [
  'Cook',
  'Stage',
  'Package',
  'Run',
  'Cite',
] as const

/** Inner tetra — game, film, sim, live. Occupancy of the product families, not a shipped vertical. */
export const UNREAL_APP_TRACKS = ['Game', 'Film', 'Sim', 'Live'] as const

const EPIC = 'https://www.unrealengine.com/'
const ORIGIN = `https://${QPU_HOST}`
const epicHrefOf = (slug: string): string => new URL(slug, EPIC).href

/** Unreal apps. Studio empty. Pixel Streaming opens this origin. */
export const qpuUnrealAppsOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/apps', `${ORIGIN}/`).href
  const templates = UNREAL_APP_TEMPLATES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const products = UNREAL_APP_PRODUCTS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: epicHrefOf(row.slug),
  }))
  const methods = UNREAL_APP_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_APP_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const studio = { name: 'Studio' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    templates.length === VE_FACES &&
    templates.length === engine.plugins.length &&
    products.length === HANDLE_HEXBITS &&
    products.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    studio.seat === 'empty' &&
    products.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === 'www.unrealengine.com' && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal apps',
    kind: 'apps' as const,
    holds,
    seat: qpuSeatOf().seat,
    studio,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    templates,
    products,
    methods,
    tracks,
    chip: qpuSeatOf(),
    faces: VE_FACES,
    handle: HANDLE_HEXBITS,
    pentagram: QPU_POINTS.length,
    tetra: TETRA,
  }
}

export const qpuUnrealAppsHolds = (a = qpuUnrealAppsOf()): boolean =>
  a.holds === true &&
  a.kind === 'apps' &&
  a.seat === 'empty' &&
  a.studio.seat === 'empty' &&
  a.templates[0]!.name === 'ThirdPerson' &&
  a.templates[0]!.plugin === 'Rendering' &&
  a.products[0]!.slug === 'unreal-engine' &&
  a.methods[0]!.point === 'CPU' &&
  a.tracks[0]!.name === 'Game' &&
  new URL(a.streaming.href).pathname === '/apps'
