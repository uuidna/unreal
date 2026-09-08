// os — Unreal occupancy of the named os host. Fourteen named images × eight os.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Iso empty. Hardware QPU lane stays empty.
// GET /boot stays Alpine netboot. GET /linux stays distros. GET /kernel stays the uuidna apex alias. GET /uuidna stays that reading. This reading is /install (alias /iso).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named os host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_OS_HOST = 'os.uuidna.com'

/** OS images — fourteen VE faces. Occupancy of the iso, not a written disk. */
export const UNREAL_OS_IMAGES = [
  'Os',
  'Install',
  'Iso',
  'Image',
  'Disk',
  'Media',
  'Setup',
  'Package',
  'Driver',
  'Firmware',
  'Partition',
  'Target',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are os.uuidna.com doors. First slug is the door. */
export const UNREAL_OS_CENSUS = [
  { name: 'Install', slug: 'install' },
  { name: 'Iso', slug: 'iso' },
  { name: 'Image', slug: 'image' },
  { name: 'Disk', slug: 'disk' },
  { name: 'Media', slug: 'media' },
  { name: 'Setup', slug: 'setup' },
  { name: 'Target', slug: 'target' },
  { name: 'WellKnown', slug: '.well-known/os.json' },
] as const

/** BindingPoint methods. Write the iso, never boot a kernel. */
export const UNREAL_OS_METHODS = [
  'Install',
  'Write',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — os, install, iso, disk. */
export const UNREAL_OS_TRACKS = ['Os', 'Install', 'Iso', 'Disk'] as const

const OS = `https://${UNREAL_OS_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const osHrefOf = (slug: string): string => new URL(slug, OS).href

/** Unreal os. Iso empty. Pixel Streaming opens this origin. */
export const qpuUnrealOsOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/install', `${ORIGIN}/`).href
  const images = UNREAL_OS_IMAGES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_OS_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: osHrefOf(row.slug),
  }))
  const methods = UNREAL_OS_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_OS_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const iso = { name: 'Iso' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_OS_HOST }
  const holds =
    images.length === VE_FACES &&
    images.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    iso.seat === 'empty' &&
    iso.host === UNREAL_OS_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_OS_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal os',
    kind: 'os' as const,
    holds,
    seat: qpuSeatOf().seat,
    iso,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    images,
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

export const qpuUnrealOsHolds = (row = qpuUnrealOsOf()): boolean =>
  row.holds === true &&
  row.kind === 'os' &&
  row.seat === 'empty' &&
  row.iso.seat === 'empty' &&
  row.iso.host === UNREAL_OS_HOST &&
  row.images[0]!.name === 'Os' &&
  row.images[0]!.plugin === 'Rendering' &&
  row.census[0]!.slug === 'install' &&
  row.census.every((c) => new URL(c.href).hostname === UNREAL_OS_HOST) &&
  row.methods[0]!.point === 'CPU' &&
  row.tracks[1]!.name === 'Install' &&
  new URL(row.streaming.href).pathname === '/install'
