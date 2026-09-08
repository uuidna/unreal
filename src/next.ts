// next — Unreal occupancy of the named next host. Fourteen named lanes × eight next.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Canary empty. Hardware QPU lane stays empty.
// GET /realize stays the occupancy clock. GET /releases stays UE5 notes. Payload stays OpenNext. GET /uuidna stays the kernel apex. This reading is /next (alias /canary).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named next host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_NEXT_HOST = 'next.uuidna.com'

/** Next lanes — fourteen VE faces. Occupancy of the canary, not a shipped release. */
export const UNREAL_NEXT_LANES = [
  'Next',
  'Preview',
  'Canary',
  'Nightly',
  'Rc',
  'Channel',
  'Ship',
  'Hold',
  'Roll',
  'Gate',
  'Lane',
  'Stage',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are next.uuidna.com doors. */
export const UNREAL_NEXT_CENSUS = [
  { name: 'Preview', slug: 'preview' },
  { name: 'Canary', slug: 'canary' },
  { name: 'Rc', slug: 'rc' },
  { name: 'Nightly', slug: 'nightly' },
  { name: 'Channel', slug: 'channel' },
  { name: 'Unreal', slug: 'unreal' },
  { name: 'Qpu', slug: 'qpu' },
  { name: 'WellKnown', slug: '.well-known/next.json' },
] as const

/** BindingPoint methods. Preview the canary, never ship a release. */
export const UNREAL_NEXT_METHODS = [
  'Preview',
  'Hold',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — next, canary, nightly, channel. */
export const UNREAL_NEXT_TRACKS = ['Next', 'Canary', 'Nightly', 'Channel'] as const

const NEXT = `https://${UNREAL_NEXT_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const nextHrefOf = (slug: string): string => new URL(slug, NEXT).href

/** Unreal next. Canary empty. Pixel Streaming opens this origin. */
export const qpuUnrealNextOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/next', `${ORIGIN}/`).href
  const lanes = UNREAL_NEXT_LANES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_NEXT_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: nextHrefOf(row.slug),
  }))
  const methods = UNREAL_NEXT_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_NEXT_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const canary = { name: 'Canary' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_NEXT_HOST }
  const holds =
    lanes.length === VE_FACES &&
    lanes.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    canary.seat === 'empty' &&
    canary.host === UNREAL_NEXT_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_NEXT_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal next',
    kind: 'next' as const,
    holds,
    seat: qpuSeatOf().seat,
    canary,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    lanes,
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

export const qpuUnrealNextHolds = (n = qpuUnrealNextOf()): boolean =>
  n.holds === true &&
  n.kind === 'next' &&
  n.seat === 'empty' &&
  n.canary.seat === 'empty' &&
  n.canary.host === UNREAL_NEXT_HOST &&
  n.lanes[0]!.name === 'Next' &&
  n.lanes[0]!.plugin === 'Rendering' &&
  n.census[0]!.slug === 'preview' &&
  n.census.every((row) => new URL(row.href).hostname === UNREAL_NEXT_HOST) &&
  n.methods[0]!.point === 'CPU' &&
  n.tracks[1]!.name === 'Canary' &&
  new URL(n.streaming.href).pathname === '/next'
