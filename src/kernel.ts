// kernel — Unreal occupancy of the named kernel host. Fourteen named apex faces × eight uuidna.com tiles.
// Desk wiring. Numbers and addresses. Apex empty. Hardware QPU lane stays empty.
// Apex uuidna.com stays the kernel. GET /theorems stays cited keys. GET /axioms stays Lean wings. GET /millennium stays Clay. GET /standing stays the file census. GET /involution stays face pairs. This package does not mint keys. This reading is /uuidna (alias /kernel).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named kernel host — already one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_KERNEL_HOST = 'uuidna.com'

/** Kernel faces — fourteen VE. Occupancy of the apex, not a minted theorem. */
export const UNREAL_KERNEL_FACES = [
  'Apex',
  'License',
  'Lean',
  'Theorem',
  'Qpu',
  'Quantum',
  'BindingPoint',
  'Vector',
  'Pentagram',
  'Article',
  'Publication',
  'Cite',
  'Archive',
  'Kernel',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are uuidna.com doors, not theorem keys. */
export const UNREAL_KERNEL_CENSUS = [
  { name: 'License', slug: 'license' },
  { name: 'Lean', slug: 'lean' },
  { name: 'Theorem', slug: 'theorem' },
  { name: 'Qpu', slug: 'qpu' },
  { name: 'Quantum', slug: 'quantum' },
  { name: 'Vector', slug: 'articles/vector-equilibrium' },
  { name: 'Pentagram', slug: 'articles/pentagram' },
  { name: 'BindingPoint', slug: 'publications/bindingpoint' },
] as const

/** BindingPoint methods. Cite the apex, never mint a key. */
export const UNREAL_KERNEL_METHODS = [
  'Cite',
  'Lean',
  'Cook',
  'Name',
  'Bind',
] as const

/** Inner tetra — apex, lean, theorem, qpu. */
export const UNREAL_KERNEL_TRACKS = ['Apex', 'Lean', 'Theorem', 'Qpu'] as const

const KERNEL = `https://${UNREAL_KERNEL_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const kernelHrefOf = (slug: string): string => new URL(slug, KERNEL).href

/** Unreal uuidna. Apex empty. Pixel Streaming opens this origin. */
export const qpuUnrealKernelOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/uuidna', `${ORIGIN}/`).href
  const faces = UNREAL_KERNEL_FACES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_KERNEL_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: kernelHrefOf(row.slug),
  }))
  const methods = UNREAL_KERNEL_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_KERNEL_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const apex = { name: 'Apex' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_KERNEL_HOST }
  const holds =
    faces.length === VE_FACES &&
    faces.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    apex.seat === 'empty' &&
    apex.host === UNREAL_KERNEL_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_KERNEL_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal uuidna',
    kind: 'kernel' as const,
    holds,
    seat: qpuSeatOf().seat,
    apex,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    faces,
    census,
    methods,
    tracks,
    chip: qpuSeatOf(),
    lattice: VE_FACES,
    handle: HANDLE_HEXBITS,
    pentagram: QPU_POINTS.length,
    tetra: TETRA,
  }
}

export const qpuUnrealKernelHolds = (k = qpuUnrealKernelOf()): boolean =>
  k.holds === true &&
  k.kind === 'kernel' &&
  k.seat === 'empty' &&
  k.apex.seat === 'empty' &&
  k.apex.host === UNREAL_KERNEL_HOST &&
  k.faces[0]!.name === 'Apex' &&
  k.faces[0]!.plugin === 'Rendering' &&
  k.census[0]!.slug === 'license' &&
  k.census.every((row) => new URL(row.href).hostname === UNREAL_KERNEL_HOST) &&
  k.methods[0]!.point === 'CPU' &&
  k.tracks[1]!.name === 'Lean' &&
  new URL(k.streaming.href).pathname === '/uuidna'
