// axioms — Unreal occupancy of uuidna Lean axiom files. Fourteen wings × eight live /lean tiles.
// Desk wiring. Numbers and addresses. Axiom empty. The kernel is axiom-free; this worker adds none.
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import { LEAN_HOST, qpuStandingFilesOf } from './standing.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Axiom files on plugin faces — fourteen VE. Occupancy of the wing, not a new axiom. */
export const UNREAL_AXIOM_FACES = [
  'Alignment.lean',
  'BindingPoint.lean',
  'Cipher.lean',
  'Clay.lean',
  'Glagolitic.lean',
  'Hexbit.lean',
  'Pentagram.lean',
  'Qpu.lean',
  'Quantum.lean',
  'Report.lean',
  'Rosette.lean',
  'Sequence.lean',
  'VectorEquilibrium.lean',
  'Wave.lean',
] as const

/** Kernel census — eight handle tiles. Slugs are live uuidna.com/lean paths. */
export const UNREAL_AXIOM_CENSUS = [
  { name: 'Qpu', slug: 'Qpu.lean' },
  { name: 'BindingPoint', slug: 'BindingPoint.lean' },
  { name: 'VectorEquilibrium', slug: 'VectorEquilibrium.lean' },
  { name: 'Clay', slug: 'Clay.lean' },
  { name: 'Wave', slug: 'Wave.lean' },
  { name: 'Pentagram', slug: 'Pentagram.lean' },
  { name: 'Quantum', slug: 'Quantum.lean' },
  { name: 'Cipher', slug: 'Cipher.lean' },
] as const

/** BindingPoint methods. Audit the wing, never add an axiom. */
export const UNREAL_AXIOM_METHODS = [
  'Cite',
  'File',
  'Decide',
  'Audit',
  'Name',
] as const

/** Inner tetra — kernel, wing, witness, port. */
export const UNREAL_AXIOM_TRACKS = ['Kernel', 'Wing', 'Witness', 'Port'] as const

const ORIGIN = `https://${QPU_HOST}`
const LEAN = `${LEAN_HOST}/`
const leanHrefOf = (slug: string): string => new URL(slug, LEAN).href

/** Unreal axioms. Axiom empty. Pixel Streaming opens this origin. */
export const qpuUnrealAxiomsOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/axioms', `${ORIGIN}/`).href
  const standingFiles = new Set(qpuStandingFilesOf())
  const faces = UNREAL_AXIOM_FACES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_AXIOM_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: leanHrefOf(row.slug),
  }))
  const methods = UNREAL_AXIOM_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_AXIOM_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const axiom = { name: 'Axiom' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    faces.length === VE_FACES &&
    faces.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    axiom.seat === 'empty' &&
    faces.every((row) => standingFiles.has(row.name) && row.name.endsWith('.lean')) &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === 'uuidna.com' && u.pathname === `/lean/${row.slug}` && standingFiles.has(row.slug)
    }) &&
    new URL(href).protocol === 'https:' &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal axioms',
    kind: 'axioms' as const,
    holds,
    seat: qpuSeatOf().seat,
    axiom,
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

export const qpuUnrealAxiomsHolds = (a = qpuUnrealAxiomsOf()): boolean =>
  a.holds === true &&
  a.kind === 'axioms' &&
  a.seat === 'empty' &&
  a.axiom.seat === 'empty' &&
  a.faces[0]!.name === 'Alignment.lean' &&
  a.faces[0]!.plugin === 'Rendering' &&
  a.census[0]!.slug === 'Qpu.lean' &&
  a.methods[0]!.point === 'CPU' &&
  a.tracks[1]!.name === 'Wing' &&
  new URL(a.streaming.href).pathname === '/axioms'
