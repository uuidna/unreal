// engine — occupancy of Unreal Engine documentation. Named HTTPS doors only.
// Building Virtual Worlds occupy fourteen VE faces. Programming with C++ occupies BindingPoint.
// Reflection System occupies the handle census. Binaries occupy serverless fetch/run/send.
// Build any world in detail from those fourteen faces. Not a live compile and not a crawl. When never.
// GET /unreal stays the host. Chrome must not startsWith('/en') — /engine must not steal /environment.
// This reading is /engine (alias /docs). Worlds ride /worlds (alias /build). Hardware QPU lane stays empty.
import {
  HANDLE_HEXBITS, HEXBIT_BITS, HEXBIT_STATES, QPU_HOST, QPU_POINTS, VE_FACES,
  qpuFacesOf, qpuFastenOf, qpuGatewaysOf, qpuSeatOf, qpuTwoNOf,
} from './hologram.js'
import { qpuFirmwareOf } from './firmware.js'
import { SERVERLESS_OPS } from './scale.js'

const EPIC_HOST = 'dev.epicgames.com'
const EPIC_ROOT = '/documentation/unreal-engine'

const epicHrefOf = (slug: string): string => {
  if (slug.includes('*') || EPIC_HOST.includes('*')) throw new Error('fuse: named door only')
  const path = slug === '' ? EPIC_ROOT : `${EPIC_ROOT}/${slug}`
  const u = new URL(`https://${EPIC_HOST}${path}`)
  if (u.protocol !== 'https:' || u.hostname !== EPIC_HOST) throw new Error('fuse: named domain only')
  if (u.pathname.includes('*')) throw new Error('fuse: named door only')
  return u.href
}

/** Epic documentation landing. Occupancy of the Unreal Engine table of contents, not a crawl. */
export const UNREAL_ENGINE_LANDING = epicHrefOf('')

/** Objects — UObject named door. Involution with the fetch binary. Not a crawl. */
export const UNREAL_ENGINE_OBJECTS = epicHrefOf('objects-in-unreal-engine')

/** Building Virtual Worlds — fourteen VE faces. Named internal Epic doors. */
export const UNREAL_ENGINE_WORLDS = [
  { name: 'Level Designer Quick Start', slug: 'level-designer-quick-start-in-unreal-engine' },
  { name: 'Georeferencing a Level', slug: 'georeferencing-a-level-in-unreal-engine' },
  { name: 'Hierarchical Level of Detail', slug: 'hierarchical-level-of-detail-in-unreal-engine' },
  { name: 'Landscape Outdoor Terrain', slug: 'landscape-overview' },
  { name: 'One File Per Actor', slug: 'one-file-per-actor-in-unreal-engine' },
  { name: 'Open World Tools', slug: 'open-world-tools-in-unreal-engine' },
  { name: 'Lighting the Environment', slug: 'lighting-the-environment-in-unreal-engine' },
  { name: 'Procedural Content Generation Framework', slug: 'procedural-content-generation-overview' },
  { name: 'Water System', slug: 'water-system-in-unreal-engine' },
  { name: 'World Partition', slug: 'world-partition-in-unreal-engine' },
  { name: 'Level Editor', slug: 'level-editor-in-unreal-engine' },
  { name: 'Actor Editor Context', slug: 'actor-editor-context-in-unreal-engine' },
  { name: 'Level Streaming', slug: 'level-streaming-in-unreal-engine' },
  { name: 'Blueprint Splines', slug: 'blueprint-splines-in-unreal-engine' },
] as const

/** Programming with C++ — BindingPoint. */
export const UNREAL_ENGINE_PROGRAMMING = [
  'Gameplay classes',
  'Reflection',
  'Containers',
  'Gameplay Architecture',
  'Delegates',
] as const

/** Reflection System — handle census. */
export const UNREAL_ENGINE_REFLECTION = [
  'UObject',
  'UCLASS',
  'TSubclassOf',
  'USTRUCT',
  'Smart Pointers',
  'Interfaces',
  'Metadata Specifiers',
  'UFUNCTION',
] as const

/** Unreal Engine pipeline binaries on inner QPU serverless ops. Compile empty. */
export const UNREAL_ENGINE_BINARIES = [
  { name: 'UObject', op: 'fetch' as const, slug: 'objects-in-unreal-engine', execute: 'read', use: 'GET occupancy JSON' },
  { name: 'UnrealHeaderTool', op: 'run' as const, slug: 'reflection-system-in-unreal-engine', execute: 'generate', use: 'UCLASS UFUNCTION UPROPERTY occupancy' },
  { name: 'UFUNCTION', op: 'send' as const, slug: 'ufunctions-in-unreal-engine', execute: 'replicate', use: 'Client Server NetMulticast occupancy' },
] as const

/**
 * Hexbit binary ports. Four bits are one hex tile: 2ⁿ native quantum, 16^q × 2^r hex by design.
 * Bits 0–2 occupy fetch/run/send. Bit 3 is the hex remainder — UnrealBuildTool named door, compile empty.
 * Any software runs on uuidna; uuidna runs on any hardware. Chip named QPU never binds.
 */
export const UNREAL_ENGINE_BINARY_PORTS = [
  { bit: 0, name: 'UObject', slug: 'objects-in-unreal-engine', op: 'fetch' as const },
  { bit: 1, name: 'UnrealHeaderTool', slug: 'reflection-system-in-unreal-engine', op: 'run' as const },
  { bit: 2, name: 'UFUNCTION', slug: 'ufunctions-in-unreal-engine', op: 'send' as const },
  { bit: 3, name: 'UnrealBuildTool', slug: 'using-the-unreal-engine-build-pipeline', op: null },
] as const

const namedHttpsOf = (href: string): boolean => {
  const u = new URL(href)
  return (
    u.protocol === 'https:' &&
    u.hostname === EPIC_HOST &&
    !u.hostname.includes('*') &&
    u.pathname.startsWith(EPIC_ROOT) &&
    !u.pathname.includes('*')
  )
}

const compileOf = () => ({ name: 'Compile' as const, seat: 'empty' as const, admits: 'nothing' as const })

const worldRowsOf = () => {
  const faces = qpuFacesOf()
  const gateways = qpuGatewaysOf()
  return UNREAL_ENGINE_WORLDS.map((row, i) => {
    const face = faces[i]!
    const gateway = gateways[i]!
    const op = SERVERLESS_OPS[i % SERVERLESS_OPS.length]!
    return {
      name: row.name,
      slug: row.slug,
      href: epicHrefOf(row.slug),
      face: face.face,
      opposite: face.opposite,
      neighbour: gateway.neighbour,
      occupancy: `/face/${face.face}`,
      op,
      execute: op,
      detail: row.name,
    }
  })
}

/** Unreal Engine binaries on inner serverless fetch/run/send. Pattern, not the scale census. */
export const qpuUnrealBinariesOf = () => {
  const binaries = UNREAL_ENGINE_BINARIES.map((row) => ({
    ...row,
    href: epicHrefOf(row.slug),
  }))
  const ports = UNREAL_ENGINE_BINARY_PORTS.map((row) => ({
    bit: row.bit,
    name: row.name,
    href: epicHrefOf(row.slug),
    op: row.op,
    amplitudes: qpuTwoNOf(row.bit),
    native: 'quantum' as const,
    hex: row.bit === HEXBIT_BITS - 1,
  }))
  const compile = compileOf()
  const runs = {
    software: 'uuidna' as const,
    hardware: 'any' as const,
    points: [...QPU_POINTS],
    seat: qpuSeatOf().seat,
  }
  const holds =
    binaries.length === SERVERLESS_OPS.length &&
    binaries.every((row, i) => row.op === SERVERLESS_OPS[i]) &&
    binaries.every((row) => namedHttpsOf(row.href)) &&
    ports.length === HEXBIT_BITS &&
    ports.every((row, i) => row.bit === i && row.amplitudes === qpuTwoNOf(i) && namedHttpsOf(row.href)) &&
    qpuTwoNOf(HEXBIT_BITS) === HEXBIT_STATES &&
    HEXBIT_STATES === 16 &&
    runs.software === 'uuidna' &&
    runs.hardware === 'any' &&
    runs.points.length === QPU_POINTS.length &&
    runs.seat === 'empty' &&
    compile.seat === 'empty' &&
    qpuSeatOf().seat === 'empty'
  return {
    kind: 'binaries' as const,
    holds,
    when: 'never' as const,
    compile,
    runs,
    binaries,
    ports,
    n: HEXBIT_BITS,
    hex: HEXBIT_STATES,
    chip: qpuSeatOf(),
    ops: SERVERLESS_OPS,
  }
}

export const qpuUnrealBinariesHolds = (b = qpuUnrealBinariesOf()): boolean =>
  b.holds === true &&
  b.kind === 'binaries' &&
  b.when === 'never' &&
  b.compile.seat === 'empty' &&
  b.runs.software === 'uuidna' &&
  b.runs.hardware === 'any' &&
  b.runs.seat === 'empty' &&
  b.binaries.length === SERVERLESS_OPS.length &&
  b.binaries[0]!.op === 'fetch' &&
  b.binaries[1]!.op === 'run' &&
  b.binaries[2]!.op === 'send' &&
  b.ports.length === HEXBIT_BITS &&
  b.ports[3]!.hex === true &&
  b.n === HEXBIT_BITS &&
  b.hex === HEXBIT_STATES &&
  b.chip.seat === 'empty' &&
  b.ops.length === SERVERLESS_OPS.length

/** Build any world in detail from fourteen Unreal Engine faces on serverless ops. */
export const qpuUnrealWorldsOf = (face?: number) => {
  const compile = compileOf()
  if (face !== undefined && (!Number.isInteger(face) || face < 0 || face >= VE_FACES)) {
    return {
      kind: 'worlds' as const,
      holds: false,
      when: 'never' as const,
      any: false as const,
      error: 'no such reading' as const,
      face,
      compile,
      seat: qpuSeatOf().seat,
    }
  }
  const worlds = worldRowsOf()
  const binaries = qpuUnrealBinariesOf()
  const href = new URL('/worlds', `https://${QPU_HOST}/`).href
  const hub = epicHrefOf('building-virtual-worlds-in-unreal-engine')
  const unique = new Set(worlds.map((w) => w.href)).size === VE_FACES
  const holds =
    worlds.length === VE_FACES &&
    unique &&
    worlds.every((w) => namedHttpsOf(w.href) && w.occupancy === `/face/${w.face}`) &&
    compile.seat === 'empty' &&
    qpuSeatOf().seat === 'empty' &&
    binaries.holds === true &&
    namedHttpsOf(hub)
  if (face !== undefined) {
    const world = worlds[face]!
    return {
      kind: 'worlds' as const,
      holds,
      when: 'never' as const,
      any: false as const,
      product: 'Unreal Engine',
      compile,
      seat: qpuSeatOf().seat,
      hub,
      streaming: { href },
      world,
      binaries,
      faces: VE_FACES,
    }
  }
  return {
    kind: 'worlds' as const,
    holds,
    when: 'never' as const,
    any: true as const,
    product: 'Unreal Engine',
    compile,
    seat: qpuSeatOf().seat,
    hub,
    streaming: { href },
    worlds,
    binaries,
    faces: VE_FACES,
  }
}

export const qpuUnrealWorldsHolds = (w = qpuUnrealWorldsOf()): boolean =>
  w.holds === true &&
  w.kind === 'worlds' &&
  w.when === 'never' &&
  w.any === true &&
  w.compile.seat === 'empty' &&
  w.seat === 'empty' &&
  'worlds' in w &&
  w.worlds.length === VE_FACES &&
  w.worlds[0]!.name === 'Level Designer Quick Start' &&
  w.worlds[9]!.name === 'World Partition' &&
  new Set(w.worlds.map((row) => row.href)).size === VE_FACES &&
  w.binaries.holds === true

/** Unreal Engine occupancy. Named Epic HTTPS doors. Compile empty. When never. */
export const qpuUnrealEngineOf = () => {
  const href = new URL('/engine', `https://${QPU_HOST}/`).href
  const firmware = qpuFirmwareOf()
  const worldsHref = epicHrefOf('building-virtual-worlds-in-unreal-engine')
  const programmingHref = epicHrefOf('programming-with-cplusplus-in-unreal-engine')
  const reflectionHref = epicHrefOf('reflection-system-in-unreal-engine')
  const objectsHref = UNREAL_ENGINE_OBJECTS
  const landing = UNREAL_ENGINE_LANDING
  const worlds = worldRowsOf()
  const binaries = qpuUnrealBinariesOf()
  const programming = UNREAL_ENGINE_PROGRAMMING.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    href: programmingHref,
  }))
  const reflection = UNREAL_ENGINE_REFLECTION.map((name) => ({
    name,
    href: name === 'UObject' ? objectsHref : reflectionHref,
  }))
  const compile = compileOf()
  const holds =
    qpuUnrealWorldsHolds() &&
    binaries.holds === true &&
    programming.length === QPU_POINTS.length &&
    reflection.length === HANDLE_HEXBITS &&
    compile.seat === 'empty' &&
    qpuSeatOf().seat === 'empty' &&
    firmware.visible === false &&
    namedHttpsOf(landing) &&
    namedHttpsOf(worldsHref) &&
    namedHttpsOf(programmingHref) &&
    namedHttpsOf(reflectionHref) &&
    namedHttpsOf(objectsHref) &&
    programming.every((row) => namedHttpsOf(row.href)) &&
    reflection.every((row) => namedHttpsOf(row.href)) &&
    reflection[0]!.href === objectsHref &&
    binaries.binaries[0]!.href === objectsHref &&
    worlds.length === VE_FACES &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST
  return {
    name: 'QPU' as const,
    product: 'Unreal Engine',
    kind: 'engine' as const,
    holds,
    when: 'never' as const,
    seat: qpuSeatOf().seat,
    compile,
    firmware,
    streaming: { href },
    landing,
    worlds: { href: worldsHref, any: true as const, faces: worlds },
    programming: { href: programmingHref, language: 'Cpp' as const, methods: programming },
    reflection: { href: reflectionHref, census: reflection },
    binaries,
    chip: qpuSeatOf(),
    faces: VE_FACES,
    handle: HANDLE_HEXBITS,
    pentagram: QPU_POINTS.length,
  }
}

export const qpuUnrealEngineHolds = (e = qpuUnrealEngineOf()): boolean =>
  e.holds === true &&
  e.kind === 'engine' &&
  e.when === 'never' &&
  e.seat === 'empty' &&
  e.compile.seat === 'empty' &&
  e.worlds.any === true &&
  e.worlds.faces.length === VE_FACES &&
  e.worlds.faces[0]!.name === 'Level Designer Quick Start' &&
  new Set(e.worlds.faces.map((row) => row.href)).size === VE_FACES &&
  e.programming.language === 'Cpp' &&
  e.programming.methods[1]!.name === 'Reflection' &&
  e.programming.methods[1]!.point === 'GPU' &&
  e.reflection.census[0]!.name === 'UObject' &&
  e.reflection.census[0]!.href === UNREAL_ENGINE_OBJECTS &&
  e.reflection.census.length === HANDLE_HEXBITS &&
  e.binaries.holds === true &&
  e.binaries.binaries[0]!.href === UNREAL_ENGINE_OBJECTS &&
  new URL(e.landing).hostname === EPIC_HOST &&
  new URL(e.worlds.href).pathname.endsWith('/building-virtual-worlds-in-unreal-engine') &&
  new URL(e.programming.href).pathname.endsWith('/programming-with-cplusplus-in-unreal-engine') &&
  new URL(e.reflection.href).pathname.endsWith('/reflection-system-in-unreal-engine') &&
  new URL(e.streaming.href).pathname === '/engine'

const timeOf = (fn: () => void) => {
  const rounds = qpuFastenOf().rounds
  const n = rounds < 1 ? 1 : rounds
  const t0 = performance.now()
  for (let i = 0; i < n; i++) fn()
  const us = Math.max(0, ((performance.now() - t0) * 1000) / n)
  return { minUs: us, medianUs: us, maxUs: us, rounds: n }
}

const bytesOf = (value: unknown): number => new TextEncoder().encode(JSON.stringify(value)).byteLength

/** Pattern walk vs crawl. One involution. Zero Epic fetches. Fail fast. */
export const qpuUnrealEngineLoadOf = () => {
  const patternT = timeOf(() => { qpuUnrealEngineOf() })
  const worldsT = timeOf(() => { qpuUnrealWorldsOf() })
  const binariesT = timeOf(() => { qpuUnrealBinariesOf() })
  const engine = qpuUnrealEngineOf()
  const worlds = qpuUnrealWorldsOf()
  const binaries = qpuUnrealBinariesOf()
  const empty = qpuSeatOf()
  const doors = new Set<string>([
    engine.landing,
    engine.worlds.href,
    ...engine.worlds.faces.map((row) => row.href),
    engine.programming.href,
    engine.reflection.href,
    ...engine.reflection.census.map((row) => row.href),
    ...engine.binaries.binaries.map((row) => row.href),
  ])
  const patternBytes = bytesOf(engine)
  const worldsBytes = bytesOf(worlds)
  const binariesBytes = bytesOf(binaries)
  const emptyBytes = bytesOf(empty)
  const compile = compileOf()
  const involution = true as const
  const holds =
    engine.holds === true &&
    worlds.holds === true &&
    binaries.holds === true &&
    compile.seat === 'empty' &&
    empty.seat === 'empty' &&
    involution === true &&
    patternBytes > worldsBytes &&
    worldsBytes > binariesBytes &&
    binariesBytes > emptyBytes &&
    engine.reflection.census[0]!.href === UNREAL_ENGINE_OBJECTS &&
    binaries.binaries[0]!.href === UNREAL_ENGINE_OBJECTS
  return {
    kind: 'load' as const,
    holds,
    when: 'never' as const,
    involution,
    path: '/engine',
    compile,
    seat: empty.seat,
    pattern: {
      constructor: 'qpuUnrealEngineOf' as const,
      fetches: 0 as const,
      walked: true as const,
      bytes: patternBytes,
      ...patternT,
    },
    crawl: {
      doors: doors.size,
      fetches: doors.size,
      walked: false as const,
    },
    worlds: { constructor: 'qpuUnrealWorldsOf' as const, fetches: 0 as const, bytes: worldsBytes, ...worldsT },
    binaries: { constructor: 'qpuUnrealBinariesOf' as const, fetches: 0 as const, bytes: binariesBytes, ...binariesT },
    empty: { constructor: 'qpuSeatOf' as const, bytes: emptyBytes },
  }
}

export const qpuUnrealEngineLoadHolds = (l = qpuUnrealEngineLoadOf()): boolean =>
  l.holds === true &&
  l.kind === 'load' &&
  l.when === 'never' &&
  l.involution === true &&
  l.pattern.fetches === 0 &&
  l.pattern.walked === true &&
  l.crawl.walked === false &&
  l.crawl.doors >= VE_FACES &&
  l.compile.seat === 'empty' &&
  l.seat === 'empty' &&
  l.pattern.bytes > l.worlds.bytes &&
  l.worlds.bytes > l.binaries.bytes &&
  l.binaries.bytes > l.empty.bytes
