// ledger — Unreal occupancy of the named audit host. Fourteen named ledgers × eight audit.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Ledger empty. Hardware QPU lane stays empty.
// GET /insights stays Unreal Insights. MCP qpu_audit stays the SEO census. GET /metrics stays formula vs peer. GET /standing stays the file census. This reading is /audit (alias /ledger).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named audit host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_LEDGER_HOST = 'audit.uuidna.com'

/** Ledger faces — fourteen VE. Occupancy of the ledger, not a written finding. */
export const UNREAL_LEDGER_FACES = [
  'Ledger',
  'Finding',
  'Trail',
  'Attest',
  'Report',
  'Hash',
  'Log',
  'Scope',
  'Control',
  'Evidence',
  'Sign',
  'Seal',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are audit.uuidna.com doors. */
export const UNREAL_LEDGER_CENSUS = [
  { name: 'Findings', slug: 'findings' },
  { name: 'Trails', slug: 'trails' },
  { name: 'Attest', slug: 'attest' },
  { name: 'Report', slug: 'report' },
  { name: 'Hash', slug: 'hash' },
  { name: 'Log', slug: 'log' },
  { name: 'Cite', slug: 'cite' },
  { name: 'WellKnown', slug: '.well-known/audit.json' },
] as const

/** BindingPoint methods. Attest the ledger, never write a finding. */
export const UNREAL_LEDGER_METHODS = [
  'Attest',
  'Trail',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — ledger, trail, hash, report. */
export const UNREAL_LEDGER_TRACKS = ['Ledger', 'Trail', 'Hash', 'Report'] as const

const LEDGER = `https://${UNREAL_LEDGER_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const ledgerHrefOf = (slug: string): string => new URL(slug, LEDGER).href

/** Unreal named audit. Ledger empty. Pixel Streaming opens this origin. */
export const qpuUnrealLedgerOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/audit', `${ORIGIN}/`).href
  const faces = UNREAL_LEDGER_FACES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_LEDGER_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: ledgerHrefOf(row.slug),
  }))
  const methods = UNREAL_LEDGER_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_LEDGER_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const ledger = { name: 'Ledger' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_LEDGER_HOST }
  const holds =
    faces.length === VE_FACES &&
    faces.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    ledger.seat === 'empty' &&
    ledger.host === UNREAL_LEDGER_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_LEDGER_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal named audit',
    kind: 'ledger' as const,
    holds,
    seat: qpuSeatOf().seat,
    ledger,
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

export const qpuUnrealLedgerHolds = (l = qpuUnrealLedgerOf()): boolean =>
  l.holds === true &&
  l.kind === 'ledger' &&
  l.seat === 'empty' &&
  l.ledger.seat === 'empty' &&
  l.ledger.host === UNREAL_LEDGER_HOST &&
  l.faces[0]!.name === 'Ledger' &&
  l.faces[0]!.plugin === 'Rendering' &&
  l.census[0]!.slug === 'findings' &&
  l.census.every((row) => new URL(row.href).hostname === UNREAL_LEDGER_HOST) &&
  l.methods[0]!.point === 'CPU' &&
  l.tracks[2]!.name === 'Hash' &&
  new URL(l.streaming.href).pathname === '/audit'
