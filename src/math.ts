// math — Unreal occupancy of FMath, vectors, and Kismet math. Fourteen named types × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Scalar empty. Hardware QPU lane stays empty.
// GET /millennium stays Clay. GET /theorems stays uuidna keys. This reading is /math (alias /vectors).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Math types — fourteen VE faces. Occupancy of the library, not a computed result. */
export const UNREAL_MATH_TYPES = [
  'Vector',
  'Rotator',
  'Quat',
  'Transform',
  'Matrix',
  'Plane',
  'Color',
  'Box',
  'Sphere',
  'Ray',
  'Interp',
  'Noise',
  'Clamp',
  'Dot',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_MATH_CENSUS = [
  { name: 'FVector', slug: 'fvector-in-unreal-engine' },
  { name: 'FRotator', slug: 'frotator-in-unreal-engine' },
  { name: 'FQuat', slug: 'fquat-in-unreal-engine' },
  { name: 'FTransform', slug: 'ftransform-in-unreal-engine' },
  { name: 'FMatrix', slug: 'fmatrix-in-unreal-engine' },
  { name: 'KismetMath', slug: 'kismet-math-library-in-unreal-engine' },
  { name: 'BlueprintMath', slug: 'math-expression-nodes-in-unreal-engine' },
  { name: 'VectorUnits', slug: 'vector-units-in-unreal-engine' },
] as const

/** BindingPoint methods. Dot the sheet, never evaluate a result. */
export const UNREAL_MATH_METHODS = [
  'Add',
  'Dot',
  'Interp',
  'Cook',
  'Cite',
] as const

/** Inner tetra — vector, rotator, matrix, scalar. */
export const UNREAL_MATH_TRACKS = ['Vector', 'Rotator', 'Matrix', 'Scalar'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal math. Scalar empty. Pixel Streaming opens this origin. */
export const qpuUnrealMathOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/math', `${ORIGIN}/`).href
  const types = UNREAL_MATH_TYPES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_MATH_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_MATH_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_MATH_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const scalar = { name: 'Scalar' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    types.length === VE_FACES &&
    types.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    scalar.seat === 'empty' &&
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
    product: 'Unreal math',
    kind: 'math' as const,
    holds,
    seat: qpuSeatOf().seat,
    scalar,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    types,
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

export const qpuUnrealMathHolds = (m = qpuUnrealMathOf()): boolean =>
  m.holds === true &&
  m.kind === 'math' &&
  m.seat === 'empty' &&
  m.scalar.seat === 'empty' &&
  m.types[0]!.name === 'Vector' &&
  m.types[0]!.plugin === 'Rendering' &&
  m.census[0]!.slug === 'fvector-in-unreal-engine' &&
  m.methods[0]!.point === 'CPU' &&
  m.tracks[3]!.name === 'Scalar' &&
  new URL(m.streaming.href).pathname === '/math'
