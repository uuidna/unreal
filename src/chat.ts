// chat — Unreal occupancy of the named chat host. Fourteen named rooms × eight chat.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Room empty. Hardware QPU lane stays empty.
// GET /message stays the Message Bus. GET /mcp stays JSON-RPC. GET /events stays the listen table. GET /speech stays visemes. GET /auth stays the session. This reading is /chat (alias /room).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named chat host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_CHAT_HOST = 'chat.uuidna.com'

/** Chat rooms — fourteen VE faces. Occupancy of the room, not a spoken line. */
export const UNREAL_CHAT_ROOMS = [
  'Room',
  'Thread',
  'Line',
  'Presence',
  'Invite',
  'Mute',
  'Mod',
  'Channel',
  'Direct',
  'Broadcast',
  'History',
  'Join',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are chat.uuidna.com doors. */
export const UNREAL_CHAT_CENSUS = [
  { name: 'Rooms', slug: 'rooms' },
  { name: 'Threads', slug: 'threads' },
  { name: 'Presence', slug: 'presence' },
  { name: 'Invite', slug: 'invite' },
  { name: 'History', slug: 'history' },
  { name: 'WellKnown', slug: '.well-known/chat.json' },
  { name: 'Ws', slug: 'ws' },
  { name: 'Sse', slug: 'sse' },
] as const

/** BindingPoint methods. Join the room, never send a line. */
export const UNREAL_CHAT_METHODS = [
  'Join',
  'Leave',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — room, thread, presence, direct. */
export const UNREAL_CHAT_TRACKS = ['Room', 'Thread', 'Presence', 'Direct'] as const

const CHAT = `https://${UNREAL_CHAT_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const chatHrefOf = (slug: string): string => new URL(slug, CHAT).href

/** Unreal chat. Room empty. Pixel Streaming opens this origin. */
export const qpuUnrealChatOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/chat', `${ORIGIN}/`).href
  const rooms = UNREAL_CHAT_ROOMS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_CHAT_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: chatHrefOf(row.slug),
  }))
  const methods = UNREAL_CHAT_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_CHAT_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const room = { name: 'Room' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_CHAT_HOST }
  const holds =
    rooms.length === VE_FACES &&
    rooms.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    room.seat === 'empty' &&
    room.host === UNREAL_CHAT_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_CHAT_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal chat',
    kind: 'chat' as const,
    holds,
    seat: qpuSeatOf().seat,
    room,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    rooms,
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

export const qpuUnrealChatHolds = (c = qpuUnrealChatOf()): boolean =>
  c.holds === true &&
  c.kind === 'chat' &&
  c.seat === 'empty' &&
  c.room.seat === 'empty' &&
  c.room.host === UNREAL_CHAT_HOST &&
  c.rooms[0]!.name === 'Room' &&
  c.rooms[0]!.plugin === 'Rendering' &&
  c.census[0]!.slug === 'rooms' &&
  c.census.every((row) => new URL(row.href).hostname === UNREAL_CHAT_HOST) &&
  c.methods[0]!.point === 'CPU' &&
  c.tracks[2]!.name === 'Presence' &&
  new URL(c.streaming.href).pathname === '/chat'
