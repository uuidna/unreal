// theorems — Unreal occupancy of uuidna Lean keys. Fourteen faces × eight live theorem tiles.
// Desk wiring. Numbers and addresses. Mint empty. This package does not mint keys.
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import { STANDING, THEOREM_HOST } from './standing.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Sealed keys on plugin faces — fourteen VE. Occupancy of the cite, not a new mint. */
export const UNREAL_THEOREM_FACES = [
  've_fourteen_faces',
  've_faces_are_handle_hexbit_coins',
  'two_seven_ray_rosettes_are_ve_faces',
  'merkaba_vertices_are_two_tetrahedra',
  'qpu_cpu_gpu_self_balance',
  'qpu_merkaba_fusion_is_the_chip',
  'qpu_inner_and_outer_experience',
  'qpu_serial_blueprint_matches_every_replica',
  'qpu_live_and_ui_are_ve_faces',
  'qpu_superpositions_are_the_ve_square',
  'pentagram_single_stroke',
  'z7rays_seven',
  'width_is_the_binding_point_0',
  'n_qubit_dimension',
] as const

/** Kernel census — eight handle tiles. Slugs are live uuidna.com/theorem paths. */
export const UNREAL_THEOREM_CENSUS = [
  { name: 'VE', slug: 've_fourteen_faces' },
  { name: 'Pentagram', slug: 'pentagram_single_stroke' },
  { name: 'Merkaba', slug: 'merkaba_vertices_are_two_tetrahedra' },
  { name: 'Chip', slug: 'qpu_merkaba_fusion_is_the_chip' },
  { name: 'Involution', slug: 'qpu_inner_and_outer_experience' },
  { name: 'Blueprint', slug: 'qpu_serial_blueprint_matches_every_replica' },
  { name: 'Live', slug: 'qpu_live_and_ui_are_ve_faces' },
  { name: 'Width', slug: 'width_is_the_binding_point_0' },
] as const

/** BindingPoint methods. Cite the kernel, never mint. */
export const UNREAL_THEOREM_METHODS = [
  'Cite',
  'Decide',
  'File',
  'Role',
  'Name',
] as const

/** Inner tetra — axiom wings this worker stands on. */
export const UNREAL_THEOREM_TRACKS = ['Quantum', 'Qpu', 'Clay', 'Wave'] as const

const ORIGIN = `https://${QPU_HOST}`
const KERNEL = `${THEOREM_HOST}/`
const theoremHrefOf = (slug: string): string => new URL(slug, KERNEL).href

/** Unreal theorems. Mint empty. Pixel Streaming opens this origin. */
export const qpuUnrealTheoremsOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/theorems', `${ORIGIN}/`).href
  const faces = UNREAL_THEOREM_FACES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_THEOREM_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: theoremHrefOf(row.slug),
  }))
  const methods = UNREAL_THEOREM_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_THEOREM_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const mint = { name: 'Mint' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const standingKeys = new Set(STANDING.map((s) => s.key))
  const holds =
    faces.length === VE_FACES &&
    faces.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    mint.seat === 'empty' &&
    faces.every((row) => standingKeys.has(row.name)) &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === 'uuidna.com' && u.pathname === `/theorem/${row.slug}` && standingKeys.has(row.slug)
    }) &&
    new URL(href).protocol === 'https:' &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal theorems',
    kind: 'theorems' as const,
    holds,
    seat: qpuSeatOf().seat,
    mint,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    faces,
    census,
    methods,
    tracks,
    chip: qpuSeatOf(),
    faceCount: VE_FACES,
    handle: HANDLE_HEXBITS,
    pentagram: QPU_POINTS.length,
    tetra: TETRA,
  }
}

export const qpuUnrealTheoremsHolds = (t = qpuUnrealTheoremsOf()): boolean =>
  t.holds === true &&
  t.kind === 'theorems' &&
  t.seat === 'empty' &&
  t.mint.seat === 'empty' &&
  t.faces[0]!.name === 've_fourteen_faces' &&
  t.faces[0]!.plugin === 'Rendering' &&
  t.census[0]!.slug === 've_fourteen_faces' &&
  t.methods[0]!.point === 'CPU' &&
  t.tracks[1]!.name === 'Qpu' &&
  new URL(t.streaming.href).pathname === '/theorems'
