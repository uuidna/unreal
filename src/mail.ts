// mail — Unreal occupancy of the named mail host. Fourteen named boxes × eight mail.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Mailbox empty. Hardware QPU lane stays empty.
// GET /message stays the Message Bus. GET /chat stays chat.uuidna.com. GET /manual stays the user manual. GET /events stays the listen table. This reading is /mail (alias /post).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named mail host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_MAIL_HOST = 'mail.uuidna.com'

/** Mail boxes — fourteen VE faces. Occupancy of the mailbox, not a delivered letter. */
export const UNREAL_MAIL_BOXES = [
  'Mailbox',
  'Inbox',
  'Outbox',
  'Draft',
  'Queue',
  'Bounce',
  'Header',
  'Body',
  'Attach',
  'Alias',
  'Domain',
  'Mx',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are mail.uuidna.com doors. */
export const UNREAL_MAIL_CENSUS = [
  { name: 'Inbox', slug: 'inbox' },
  { name: 'Send', slug: 'send' },
  { name: 'Smtp', slug: 'smtp' },
  { name: 'Imap', slug: 'imap' },
  { name: 'Mx', slug: 'mx' },
  { name: 'Dkim', slug: 'dkim' },
  { name: 'Spf', slug: 'spf' },
  { name: 'WellKnown', slug: '.well-known/mail.json' },
] as const

/** BindingPoint methods. Enqueue the mailbox, never deliver a letter. */
export const UNREAL_MAIL_METHODS = [
  'Enqueue',
  'Deliver',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — inbox, outbox, queue, mx. */
export const UNREAL_MAIL_TRACKS = ['Inbox', 'Outbox', 'Queue', 'Mx'] as const

const MAIL = `https://${UNREAL_MAIL_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const mailHrefOf = (slug: string): string => new URL(slug, MAIL).href

/** Unreal mail. Mailbox empty. Pixel Streaming opens this origin. */
export const qpuUnrealMailOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/mail', `${ORIGIN}/`).href
  const boxes = UNREAL_MAIL_BOXES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_MAIL_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: mailHrefOf(row.slug),
  }))
  const methods = UNREAL_MAIL_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_MAIL_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const mailbox = { name: 'Mailbox' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_MAIL_HOST }
  const holds =
    boxes.length === VE_FACES &&
    boxes.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    mailbox.seat === 'empty' &&
    mailbox.host === UNREAL_MAIL_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_MAIL_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal mail',
    kind: 'mail' as const,
    holds,
    seat: qpuSeatOf().seat,
    mailbox,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    boxes,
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

export const qpuUnrealMailHolds = (m = qpuUnrealMailOf()): boolean =>
  m.holds === true &&
  m.kind === 'mail' &&
  m.seat === 'empty' &&
  m.mailbox.seat === 'empty' &&
  m.mailbox.host === UNREAL_MAIL_HOST &&
  m.boxes[0]!.name === 'Mailbox' &&
  m.boxes[0]!.plugin === 'Rendering' &&
  m.census[0]!.slug === 'inbox' &&
  m.census.every((row) => new URL(row.href).hostname === UNREAL_MAIL_HOST) &&
  m.methods[0]!.point === 'CPU' &&
  m.tracks[3]!.name === 'Mx' &&
  new URL(m.streaming.href).pathname === '/mail'
