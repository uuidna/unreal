// roles — Unreal occupancy of ENetRole, replication, and authority. Fourteen named roles × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Role empty. Hardware QPU lane stays empty.
// GET /player stays Pixel Streaming. GET /battle stays GAS. GET /mapping stays Enhanced Input. This reading is /roles (alias /netrole).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Net roles — fourteen VE faces. Occupancy of the role, not a possessed pawn. */
export const UNREAL_ROLE_FACES = [
  'Authority',
  'Autonomous',
  'Simulated',
  'None',
  'Server',
  'Client',
  'Listen',
  'Dedicated',
  'Spectator',
  'Possess',
  'Owner',
  'Replay',
  'Archive',
  'Cite',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_ROLE_CENSUS = [
  { name: 'Replication', slug: 'actor-replication-in-unreal-engine' },
  { name: 'Networking', slug: 'networking-overview' },
  { name: 'Graph', slug: 'replication-graph-in-unreal-engine' },
  { name: 'Dedicated', slug: 'dedicated-servers' },
  { name: 'Listen', slug: 'listen-server-in-unreal-engine' },
  { name: 'Ownership', slug: 'actor-ownership-in-unreal-engine' },
  { name: 'Movement', slug: 'character-movement-component-replication' },
  { name: 'Profiling', slug: 'network-profiler-in-unreal-engine' },
] as const

/** BindingPoint methods. Name the role, never possess a pawn. */
export const UNREAL_ROLE_METHODS = [
  'Replicate',
  'Possess',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — authority, autonomous, simulated, client. */
export const UNREAL_ROLE_TRACKS = ['Authority', 'Autonomous', 'Simulated', 'Client'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal roles. Role empty. Pixel Streaming opens this origin. */
export const qpuUnrealRolesOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/roles', `${ORIGIN}/`).href
  const faces = UNREAL_ROLE_FACES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_ROLE_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_ROLE_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_ROLE_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const role = { name: 'Role' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    faces.length === VE_FACES &&
    faces.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    role.seat === 'empty' &&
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
    product: 'Unreal roles',
    kind: 'roles' as const,
    holds,
    seat: qpuSeatOf().seat,
    role,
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

export const qpuUnrealRolesHolds = (r = qpuUnrealRolesOf()): boolean =>
  r.holds === true &&
  r.kind === 'roles' &&
  r.seat === 'empty' &&
  r.role.seat === 'empty' &&
  r.faces[0]!.name === 'Authority' &&
  r.faces[0]!.plugin === 'Rendering' &&
  r.census[0]!.slug === 'actor-replication-in-unreal-engine' &&
  r.methods[0]!.point === 'CPU' &&
  r.tracks[0]!.name === 'Authority' &&
  new URL(r.streaming.href).pathname === '/roles'
