// cdn — Unreal occupancy of the named CDN host. Fourteen named edges × eight cdn.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Origin empty. Hardware QPU lane stays empty.
// GET /scale stays serverless. GET /bindings stays the fused provider census. GET /icons and /fonts stay Unreal style occupancy. This reading is /cdn (alias /cache).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named CDN host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_CDN_HOST = 'cdn.uuidna.com'

/** CDN edges — fourteen VE faces. Occupancy of the origin, not a cached byte. */
export const UNREAL_CDN_EDGES = [
  'Origin',
  'Edge',
  'Cache',
  'Hit',
  'Miss',
  'Purge',
  'Push',
  'Pull',
  'Font',
  'Icon',
  'Asset',
  'Mirror',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are cdn.uuidna.com doors. */
export const UNREAL_CDN_CENSUS = [
  { name: 'Icon', slug: 'icon.svg' },
  { name: 'Og', slug: 'og.svg' },
  { name: 'Fonts', slug: 'fonts' },
  { name: 'Icons', slug: 'icons' },
  { name: 'Unreal', slug: 'unreal' },
  { name: 'Qpu', slug: 'qpu' },
  { name: 'Firmware', slug: 'firmware' },
  { name: 'Hologram', slug: 'hologram.svg' },
] as const

/** BindingPoint methods. Push the origin, never fill a cache. */
export const UNREAL_CDN_METHODS = [
  'Push',
  'Pull',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — origin, edge, font, icon. */
export const UNREAL_CDN_TRACKS = ['Origin', 'Edge', 'Font', 'Icon'] as const

const CDN = `https://${UNREAL_CDN_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const cdnHrefOf = (slug: string): string => new URL(slug, CDN).href

/** Unreal CDN. Origin empty. Pixel Streaming opens this origin. */
export const qpuUnrealCdnOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/cdn', `${ORIGIN}/`).href
  const edges = UNREAL_CDN_EDGES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_CDN_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: cdnHrefOf(row.slug),
  }))
  const methods = UNREAL_CDN_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_CDN_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const origin = { name: 'Origin' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_CDN_HOST }
  const holds =
    edges.length === VE_FACES &&
    edges.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    origin.seat === 'empty' &&
    origin.host === UNREAL_CDN_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_CDN_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal CDN',
    kind: 'cdn' as const,
    holds,
    seat: qpuSeatOf().seat,
    origin,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    edges,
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

export const qpuUnrealCdnHolds = (c = qpuUnrealCdnOf()): boolean =>
  c.holds === true &&
  c.kind === 'cdn' &&
  c.seat === 'empty' &&
  c.origin.seat === 'empty' &&
  c.origin.host === UNREAL_CDN_HOST &&
  c.edges[0]!.name === 'Origin' &&
  c.edges[0]!.plugin === 'Rendering' &&
  c.census[0]!.slug === 'icon.svg' &&
  c.census.every((row) => new URL(row.href).hostname === UNREAL_CDN_HOST) &&
  c.methods[0]!.point === 'CPU' &&
  c.tracks[2]!.name === 'Font' &&
  new URL(c.streaming.href).pathname === '/cdn'
