// linux — Unreal occupancy of the named linux host. Fourteen named distros × eight linux.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Root empty. Hardware QPU lane stays empty.
// GET /kernel stays the uuidna apex alias. GET /uuidna stays that reading. GET /boot stays Alpine netboot. GET /standing stays the file census. This reading is /linux (alias /uname).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named linux host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_LINUX_HOST = 'linux.uuidna.com'

/** Linux distros — fourteen VE faces. Occupancy of the root, not a booted kernel. */
export const UNREAL_LINUX_DISTROS = [
  'Linux',
  'Distro',
  'Syscall',
  'Root',
  'Init',
  'Module',
  'Driver',
  'Process',
  'Memory',
  'Filesystem',
  'Network',
  'Uname',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are linux.uuidna.com doors. */
export const UNREAL_LINUX_CENSUS = [
  { name: 'Uname', slug: 'uname' },
  { name: 'Syscall', slug: 'syscall' },
  { name: 'Root', slug: 'root' },
  { name: 'Init', slug: 'init' },
  { name: 'Distro', slug: 'distro' },
  { name: 'Module', slug: 'module' },
  { name: 'Process', slug: 'process' },
  { name: 'WellKnown', slug: '.well-known/linux.json' },
] as const

/** BindingPoint methods. Name the distro, never patch a kernel. */
export const UNREAL_LINUX_METHODS = [
  'Uname',
  'Tick',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — linux, distro, syscall, root. */
export const UNREAL_LINUX_TRACKS = ['Linux', 'Distro', 'Syscall', 'Root'] as const

const LINUX = `https://${UNREAL_LINUX_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const linuxHrefOf = (slug: string): string => new URL(slug, LINUX).href

/** Unreal linux. Root empty. Pixel Streaming opens this origin. */
export const qpuUnrealLinuxOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/linux', `${ORIGIN}/`).href
  const distros = UNREAL_LINUX_DISTROS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_LINUX_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: linuxHrefOf(row.slug),
  }))
  const methods = UNREAL_LINUX_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_LINUX_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const root = { name: 'Root' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_LINUX_HOST }
  const holds =
    distros.length === VE_FACES &&
    distros.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    root.seat === 'empty' &&
    root.host === UNREAL_LINUX_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_LINUX_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal linux',
    kind: 'linux' as const,
    holds,
    seat: qpuSeatOf().seat,
    root,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    distros,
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

export const qpuUnrealLinuxHolds = (n = qpuUnrealLinuxOf()): boolean =>
  n.holds === true &&
  n.kind === 'linux' &&
  n.seat === 'empty' &&
  n.root.seat === 'empty' &&
  n.root.host === UNREAL_LINUX_HOST &&
  n.distros[0]!.name === 'Linux' &&
  n.distros[0]!.plugin === 'Rendering' &&
  n.census[0]!.slug === 'uname' &&
  n.census.every((row) => new URL(row.href).hostname === UNREAL_LINUX_HOST) &&
  n.methods[0]!.point === 'CPU' &&
  n.tracks[1]!.name === 'Distro' &&
  new URL(n.streaming.href).pathname === '/linux'
