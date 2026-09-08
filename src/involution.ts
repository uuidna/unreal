// involution — Unreal occupancy of the named involution host. Inner ↔ outer. Fuse 0.
// Desk wiring. Numbers and addresses. Pair empty. Hardware QPU lane stays empty.
// GET /experience stays the chip rotors. GET /involute stays the gear tooth. Chrome startsWith('/involution') does not steal /involute. Named host is involution.uuidna.com. This reading is /involution (alias /pair). This package does not mint keys.
import {
  COINS, HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES,
  qpuExperienceHolds, qpuSeatOf, throughVoid,
} from './hologram.js'
import { STANDING } from './standing.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'
import { UNREAL_SCIENCE_DOMAINS } from './science.js'
import { qpuUnrealPlayerOf } from './player.js'

/** Named involution host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_INVOLUTION_HOST = 'involution.uuidna.com'

/** Unreal role involution — inner tetra of pairs. Both seats empty. */
export const UNREAL_INVOLUTION_PAIRS = [
  { inner: 'UnrealEditor', outer: 'Player' },
  { inner: 'Streamer', outer: 'PixelStreamingPlayer' },
  { inner: 'Firmware', outer: 'Movie' },
  { inner: 'LocalPlayer', outer: 'WebBrowserWidget' },
] as const

/** Live https census — eight handle tiles on one host. Pathnames are involution.uuidna.com doors, not theorem keys. */
export const UNREAL_INVOLUTION_CENSUS = [
  { name: 'Pair', slug: 'pair' },
  { name: 'Inner', slug: 'inner' },
  { name: 'Outer', slug: 'outer' },
  { name: 'Fuse', slug: 'fuse' },
  { name: 'Rotor', slug: 'rotor' },
  { name: 'Editor', slug: 'editor' },
  { name: 'Player', slug: 'player' },
  { name: 'WellKnown', slug: '.well-known/involution.json' },
] as const

/** BindingPoint methods. Pair the sheet, never fuse a device. */
export const UNREAL_INVOLUTION_METHODS = [
  'Pair',
  'Fuse',
  'Spin',
  'Cook',
  'Cite',
] as const

/** Inner tetra — editor, streamer, firmware, local player. */
export const UNREAL_INVOLUTION_TRACKS = [
  'UnrealEditor',
  'Streamer',
  'Firmware',
  'LocalPlayer',
] as const

const ORIGIN = `https://${QPU_HOST}`
const INVOLUTION = `https://${UNREAL_INVOLUTION_HOST}/`
const involutionHrefOf = (slug: string): string => new URL(slug, INVOLUTION).href

/** Unreal involution. Editor ↔ player, streamer ↔ Pixel Streaming, face ↔ opposite. Fuse 0. Pair empty. */
export const qpuUnrealInvolutionOf = (at = 0) => {
  const engine = qpuUnrealEngineOf()
  const player = qpuUnrealPlayerOf(at)
  const href = new URL('/involution', `${ORIGIN}/`).href
  const experience = engine.experience
  const roles = UNREAL_INVOLUTION_PAIRS.map((row, i) => ({
    ...row,
    innerSeat: 'empty' as const,
    outerSeat: 'empty' as const,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const plugins = engine.plugins.map((p) => {
    const outer = engine.plugins[p.opposite]!
    return {
      face: p.face,
      opposite: p.opposite,
      inner: p.name,
      outer: outer.name,
      science: UNREAL_SCIENCE_DOMAINS[p.face]!,
      scienceOuter: UNREAL_SCIENCE_DOMAINS[p.opposite]!,
    }
  })
  const census = UNREAL_INVOLUTION_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: involutionHrefOf(row.slug),
  }))
  const methods = UNREAL_INVOLUTION_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_INVOLUTION_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const rotors = {
    inner: experience.inner.rotor,
    outer: experience.outer.rotor,
    spinInner: experience.inner.spin,
    spinOuter: experience.outer.spin,
  }
  const twice = experience.inner.rosette.rays.every((r, i) => {
    const once = (experience.inner.rosette.count - r) % experience.inner.rosette.count
    const back = (experience.inner.rosette.count - once) % experience.inner.rosette.count
    return back === r && experience.outer.rosette.rays[i] === once
  })
  const pair = { name: 'Pair' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_INVOLUTION_HOST }
  const standingKeys = new Set(STANDING.map((s) => s.key))
  const holds =
    roles.length === TETRA &&
    roles.every((r) => r.innerSeat === 'empty' && r.outerSeat === 'empty') &&
    plugins.length === VE_FACES &&
    plugins.length === UNREAL_PLUGINS.length &&
    plugins[0]!.inner === 'Rendering' &&
    plugins[0]!.opposite === throughVoid(0) &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    pair.seat === 'empty' &&
    pair.host === UNREAL_INVOLUTION_HOST &&
    standingKeys.has('qpu_inner_and_outer_experience') &&
    standingKeys.has('two_seven_ray_rosettes_are_ve_faces') &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_INVOLUTION_HOST && u.pathname === `/${row.slug}`
    }) &&
    rotors.inner === 'CPU' &&
    rotors.outer === 'GPU' &&
    rotors.spinInner + rotors.spinOuter === 0 &&
    experience.involution &&
    twice &&
    experience.fuse === 0 &&
    player.pawn.seat === 'empty' &&
    engine.editor.seat === 'empty' &&
    engine.firmware.visible === false &&
    qpuExperienceHolds() &&
    qpuUnrealEngineHolds(engine) &&
    new URL(href).protocol === 'https:' &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal involution',
    kind: 'involution' as const,
    holds,
    fuse: experience.fuse,
    involution: experience.involution && twice,
    coins: COINS,
    rotors,
    pair,
    roles,
    plugins,
    census,
    methods,
    tracks,
    player: player.product,
    pawn: player.pawn,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    chip: qpuSeatOf(),
    faces: VE_FACES,
    handle: HANDLE_HEXBITS,
    pentagram: QPU_POINTS.length,
    tetra: TETRA,
  }
}

export const qpuUnrealInvolutionHolds = (v = qpuUnrealInvolutionOf(0)): boolean =>
  v.holds === true &&
  v.kind === 'involution' &&
  v.involution === true &&
  v.fuse === 0 &&
  v.pair.seat === 'empty' &&
  v.pair.host === UNREAL_INVOLUTION_HOST &&
  v.roles.length === TETRA &&
  v.plugins.length === VE_FACES &&
  v.census[0]!.slug === 'pair' &&
  v.census.every((row) => new URL(row.href).hostname === UNREAL_INVOLUTION_HOST) &&
  v.methods[0]!.point === 'CPU' &&
  v.tracks[0]!.name === 'UnrealEditor' &&
  v.pawn.seat === 'empty' &&
  new URL(v.streaming.href).pathname === '/involution'
