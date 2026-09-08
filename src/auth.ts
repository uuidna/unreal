// auth — Unreal occupancy of the named auth host. Fourteen named claims × eight auth.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Session empty. Hardware QPU lane stays empty.
// GET /seat stays the empty chip. GET /roles stays ENetRole. GET /player stays Pixel Streaming. GET /bindings stays fused providers. This reading is /auth (alias /session).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named auth host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_AUTH_HOST = 'auth.uuidna.com'

/** Auth claims — fourteen VE faces. Occupancy of the session, not a logged-in user. */
export const UNREAL_AUTH_CLAIMS = [
  'Session',
  'Token',
  'Claim',
  'Issuer',
  'Audience',
  'Nonce',
  'Challenge',
  'Refresh',
  'Scope',
  'Realm',
  'Cookie',
  'Jwks',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are auth.uuidna.com doors. */
export const UNREAL_AUTH_CENSUS = [
  { name: 'Authorize', slug: 'authorize' },
  { name: 'Token', slug: 'token' },
  { name: 'Userinfo', slug: 'userinfo' },
  { name: 'Jwks', slug: 'jwks.json' },
  { name: 'OpenId', slug: '.well-known/openid-configuration' },
  { name: 'Login', slug: 'login' },
  { name: 'Logout', slug: 'logout' },
  { name: 'Session', slug: 'session' },
] as const

/** BindingPoint methods. Challenge the session, never log a user in. */
export const UNREAL_AUTH_METHODS = [
  'Challenge',
  'Verify',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — session, token, claim, realm. */
export const UNREAL_AUTH_TRACKS = ['Session', 'Token', 'Claim', 'Realm'] as const

const AUTH = `https://${UNREAL_AUTH_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const authHrefOf = (slug: string): string => new URL(slug, AUTH).href

/** Unreal auth. Session empty. Pixel Streaming opens this origin. */
export const qpuUnrealAuthOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/auth', `${ORIGIN}/`).href
  const claims = UNREAL_AUTH_CLAIMS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_AUTH_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: authHrefOf(row.slug),
  }))
  const methods = UNREAL_AUTH_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_AUTH_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const session = { name: 'Session' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_AUTH_HOST }
  const holds =
    claims.length === VE_FACES &&
    claims.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    session.seat === 'empty' &&
    session.host === UNREAL_AUTH_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_AUTH_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal auth',
    kind: 'auth' as const,
    holds,
    seat: qpuSeatOf().seat,
    session,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    claims,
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

export const qpuUnrealAuthHolds = (a = qpuUnrealAuthOf()): boolean =>
  a.holds === true &&
  a.kind === 'auth' &&
  a.seat === 'empty' &&
  a.session.seat === 'empty' &&
  a.session.host === UNREAL_AUTH_HOST &&
  a.claims[0]!.name === 'Session' &&
  a.claims[0]!.plugin === 'Rendering' &&
  a.census[0]!.slug === 'authorize' &&
  a.census.every((row) => new URL(row.href).hostname === UNREAL_AUTH_HOST) &&
  a.methods[0]!.point === 'CPU' &&
  a.tracks[3]!.name === 'Realm' &&
  new URL(a.streaming.href).pathname === '/auth'
