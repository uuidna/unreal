// locks — fourteen QPU gate involutions. Face ↔ opposite; throughVoid twice is identity.
// Desk wiring. Numbers and addresses. Key empty. Hardware QPU lane stays empty.
// GET /bindings stays fused providers. GET /involution stays pair. Chrome must not startsWith('/lo')
// (steals /locales) or startsWith('/ga') (steals /games /gauge). This reading is /locks (alias /gates).
// Only QPU unlocks a gate. No env skip. Version control runs locks-run before ci.
import {
  BASE, HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES,
  qpuFacesOf, qpuSeatOf, throughVoid,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Critic-trained gate names — fourteen VE faces. Occupancy of the involution, not a live reviewer. */
export const QPU_GATE_NAMES = [
  'Honesty',
  'Scope',
  'Citation',
  'Drift',
  'Seal',
  'Boundary',
  'Overclaim',
  'Fabrication',
  'Coverage',
  'Sufficiency',
  'Refutation',
  'Refusal',
  'Witness',
  'Receipt',
] as const

/** Kernel census — eight handle tiles. Slugs are live uuidna.com/theorem paths. */
export const QPU_LOCK_CENSUS = [
  { name: 'Involution', slug: 'qpu_inner_and_outer_experience' },
  { name: 'Faces', slug: 've_fourteen_faces' },
  { name: 'Rotors', slug: 'two_seven_ray_rosettes_are_ve_faces' },
  { name: 'Chip', slug: 'qpu_merkaba_fusion_is_the_chip' },
  { name: 'Width', slug: 'width_is_the_binding_point_0' },
  { name: 'Name', slug: 'naming_the_binding_point_is_total' },
  { name: 'Coverage', slug: 'hardware_coverage_is_not_correctness_coverage' },
  { name: 'Square', slug: 'qpu_superpositions_are_the_ve_square' },
] as const

/** BindingPoint methods. Turn the sheet, never skip a gate. */
export const QPU_LOCK_METHODS = [
  'Lock',
  'Pair',
  'Train',
  'Cite',
  'Bind',
] as const

/** Inner tetra — lock, pair, train, prove. */
export const QPU_LOCK_TRACKS = ['Lock', 'Pair', 'Train', 'Prove'] as const

export const QPU_LOCK_CELLS = VE_FACES * VE_FACES * VE_FACES
export const QPU_LOCK_LATTICE = VE_FACES * VE_FACES

const ORIGIN = `https://${QPU_HOST}`
const KERNEL = 'https://uuidna.com/theorem/'
const theoremHrefOf = (slug: string): string => new URL(slug, KERNEL).href

const involutionOf = (raw: number): { value: number; paired: number; holds: boolean } => {
  const value = throughVoid(raw)
  const paired = throughVoid(value)
  return { value, paired, holds: paired === raw }
}

/** Fourteen gates × fourteen neighbours × fourteen rotations. Each cell is an involution. */
export const qpuLockCellsOf = () => {
  const faces = qpuFacesOf()
  const cells = faces.flatMap((f) =>
    Array.from({ length: VE_FACES }, (_, neighbour) =>
      Array.from({ length: VE_FACES }, (_, k) => {
        const raw = (f.face + neighbour + k) % BASE
        const inv = involutionOf(raw)
        return {
          face: f.face,
          neighbour,
          k,
          raw,
          value: inv.value,
          paired: inv.paired,
          opposite: f.opposite,
          involution: inv.holds,
        }
      })))
  return cells.flat()
}

/** One lock per VE face. `by` is QPU only when that face's involution slice holds. Never a third unlocker. */
export const qpuLocksOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/locks', `${ORIGIN}/`).href
  const faces = qpuFacesOf()
  const cells = qpuLockCellsOf()
  const locks = faces.map((f, i) => {
    const slice = cells.filter((c) => c.face === f.face)
    const involution = slice.every((c) => c.involution)
    return {
      name: QPU_GATE_NAMES[i]!,
      plugin: UNREAL_PLUGINS[i]!,
      face: f.face,
      opposite: f.opposite,
      by: involution ? ('QPU' as const) : ('locked' as const),
      cells: slice.length,
      involution,
    }
  })
  let prev = 0
  const chain = locks.map((lock, i) => {
    const receipt = (prev + lock.face) % BASE
    const block = { i, face: lock.face, by: lock.by, prev, receipt }
    prev = receipt
    return block
  })
  const train = locks.map((lock) => {
    const outer = locks.find((row) => row.face === lock.opposite) ?? lock
    return {
      inner: lock.name,
      outer: outer.name,
      face: lock.face,
      opposite: lock.opposite,
      by: lock.by,
      involution: lock.involution && outer.involution,
    }
  })
  const census = QPU_LOCK_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: theoremHrefOf(row.slug),
  }))
  const methods = QPU_LOCK_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = QPU_LOCK_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const key = { name: 'Key' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const unlocked = locks.every((row) => row.by === 'QPU')
  const holds =
    locks.length === VE_FACES &&
    locks.length === QPU_GATE_NAMES.length &&
    locks.length === UNREAL_PLUGINS.length &&
    cells.length === QPU_LOCK_CELLS &&
    train.length === VE_FACES &&
    train.every((row) => row.involution) &&
    chain.length === VE_FACES &&
    chain[0]!.prev === 0 &&
    unlocked &&
    census.length === HANDLE_HEXBITS &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    key.seat === 'empty' &&
    cells.every((c) => throughVoid(throughVoid(c.value)) === c.value || c.value === 9) &&
    new URL(href).protocol === 'https:' &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal locks',
    kind: 'locks' as const,
    holds,
    seat: qpuSeatOf().seat,
    key,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    locks,
    train,
    chain,
    cells: cells.length,
    lattice: QPU_LOCK_LATTICE,
    unlocked,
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

export const qpuLocksHolds = (r = qpuLocksOf()): boolean =>
  r.holds === true &&
  r.kind === 'locks' &&
  r.seat === 'empty' &&
  r.key.seat === 'empty' &&
  r.unlocked === true &&
  r.locks[0]!.name === 'Honesty' &&
  r.locks[0]!.by === 'QPU' &&
  r.chain[0]!.prev === 0 &&
  r.cells === QPU_LOCK_CELLS &&
  r.lattice === QPU_LOCK_LATTICE &&
  r.train[0]!.involution === true &&
  new URL(r.streaming.href).pathname === '/locks'
