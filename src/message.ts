// message — Unreal occupancy of the Message Bus, UDP/TCP messaging, and Message RPC. Fourteen named envelopes × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Inbox empty. Hardware QPU lane stays empty.
// GET /events stays the event listen table. GET /mcp stays JSON-RPC. GET /speech stays visemes. This reading is /message (alias /bus).
import {
  ADDRESS_BITS, HANDLE_HEXBITS, HEXBIT_BITS, QPU_HOST, QPU_POINTS, TETRA, UUID_HEXBITS, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Message envelopes — fourteen VE faces. Occupancy of the bus, not a live packet. */
export const UNREAL_MESSAGE_ENVELOPES = [
  'Bus',
  'Endpoint',
  'Handler',
  'Envelope',
  'Serialize',
  'UDP',
  'TCP',
  'Rpc',
  'Bridge',
  'Intercept',
  'Filter',
  'Queue',
  'Reply',
  'Inbox',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_MESSAGE_CENSUS = [
  { name: 'Messaging', slug: 'messaging-in-unreal-engine' },
  { name: 'UDP', slug: 'udp-messaging-in-unreal-engine' },
  { name: 'TCP', slug: 'tcp-messaging-in-unreal-engine' },
  { name: 'Rpc', slug: 'message-rpc-in-unreal-engine' },
  { name: 'Gameplay', slug: 'gameplay-messaging-in-unreal-engine' },
  { name: 'Chat', slug: 'online-chat-in-unreal-engine' },
  { name: 'Logging', slug: 'logging-in-unreal-engine' },
  { name: 'Notify', slug: 'notifications-in-unreal-engine' },
] as const

/** BindingPoint methods. Route the sheet, never send a live packet. */
export const UNREAL_MESSAGE_METHODS = [
  'Send',
  'Route',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — bus, udp, rpc, queue. */
export const UNREAL_MESSAGE_TRACKS = ['Bus', 'Udp', 'Rpc', 'Queue'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Four bytes per token — same estimate as the school; the ratio is the instrument. */
export const MESSAGE_TOKEN_BYTES = HEXBIT_BITS

/** qpuMessageMetricsOf() → AI cost of enumerating fourteen envelopes vs messaging one address.
 *  Payload loads at request only. Inbox empty — occupancy of the metric, not a billed invoice. */
export const qpuMessageMetricsOf = () => {
  const addressBytes = ADDRESS_BITS / 8
  const addressTokens = addressBytes / MESSAGE_TOKEN_BYTES
  const envelopeFanout = VE_FACES
  const censusFanout = HANDLE_HEXBITS
  const payloadBytesIfEnumerated = envelopeFanout * addressBytes
  const savedBytes = payloadBytesIfEnumerated - addressBytes
  const savedTokens = savedBytes / MESSAGE_TOKEN_BYTES
  const ratio = envelopeFanout
  const holds =
    addressBytes === UUID_HEXBITS * HEXBIT_BITS / 8 &&
    addressTokens === HEXBIT_BITS &&
    MESSAGE_TOKEN_BYTES === HEXBIT_BITS &&
    ratio === VE_FACES &&
    censusFanout === HANDLE_HEXBITS &&
    savedBytes === (VE_FACES - 1) * addressBytes &&
    savedTokens === (VE_FACES - 1) * addressTokens
  return {
    kind: 'message' as const,
    product: 'Unreal message',
    addressBytes,
    tokenBytes: MESSAGE_TOKEN_BYTES,
    addressTokens,
    envelopeFanout,
    censusFanout,
    payloadBytesIfEnumerated,
    savedBytes,
    savedTokens,
    ratio,
    holds,
    inbox: { name: 'Inbox' as const, seat: 'empty' as const, admits: 'nothing' as const },
    honest:
      'A uuid is 16 bytes whatever it names. Tokens are four bytes. Fourteen envelopes as fourteen addresses '
      + 'cost fourteen times one bus message. The payload loads at request only. This is occupancy of the '
      + 'metric, not a billed invoice.',
  }
}

export const qpuMessageMetricsHolds = (m = qpuMessageMetricsOf()): boolean =>
  m.holds === true &&
  m.kind === 'message' &&
  m.inbox.seat === 'empty' &&
  m.addressBytes === 16 &&
  m.addressTokens === HEXBIT_BITS &&
  m.ratio === VE_FACES

/** Unreal message. Inbox empty. Pixel Streaming opens this origin. */
export const qpuUnrealMessageOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/message', `${ORIGIN}/`).href
  const envelopes = UNREAL_MESSAGE_ENVELOPES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_MESSAGE_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_MESSAGE_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_MESSAGE_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const inbox = { name: 'Inbox' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    envelopes.length === VE_FACES &&
    envelopes.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    inbox.seat === 'empty' &&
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
    product: 'Unreal message',
    kind: 'message' as const,
    holds,
    seat: qpuSeatOf().seat,
    inbox,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    envelopes,
    census,
    methods,
    tracks,
    metrics: qpuMessageMetricsOf(),
    chip: qpuSeatOf(),
    faces: VE_FACES,
    handle: HANDLE_HEXBITS,
    pentagram: QPU_POINTS.length,
    tetra: TETRA,
  }
}

export const qpuUnrealMessageHolds = (m = qpuUnrealMessageOf()): boolean =>
  m.holds === true &&
  m.kind === 'message' &&
  m.seat === 'empty' &&
  m.inbox.seat === 'empty' &&
  m.envelopes[0]!.name === 'Bus' &&
  m.envelopes[0]!.plugin === 'Rendering' &&
  m.census[0]!.slug === 'messaging-in-unreal-engine' &&
  m.methods[0]!.point === 'CPU' &&
  m.tracks[2]!.name === 'Rpc' &&
  qpuMessageMetricsHolds(m.metrics) &&
  new URL(m.streaming.href).pathname === '/message'
