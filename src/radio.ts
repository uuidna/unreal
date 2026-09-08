// radio — Unreal occupancy of the named radio host. Fourteen named bands × eight radio.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Tuner empty. Hardware QPU lane stays empty.
// GET /music stays MetaSounds. GET /audio stays the mixer alias. GET /speech stays visemes. GET /chat stays chat.uuidna.com. GET /events stays the listen table. This reading is /radio (alias /broadcast).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named radio host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_RADIO_HOST = 'radio.uuidna.com'

/** Radio bands — fourteen VE faces. Occupancy of the tuner, not a live broadcast. */
export const UNREAL_RADIO_BANDS = [
  'Radio',
  'Tuner',
  'Station',
  'Band',
  'Frequency',
  'Broadcast',
  'Transmit',
  'Receive',
  'Antenna',
  'Wave',
  'Mix',
  'Cue',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are radio.uuidna.com doors. */
export const UNREAL_RADIO_CENSUS = [
  { name: 'Tuner', slug: 'tuner' },
  { name: 'Station', slug: 'station' },
  { name: 'Band', slug: 'band' },
  { name: 'Frequency', slug: 'frequency' },
  { name: 'Broadcast', slug: 'broadcast' },
  { name: 'Mix', slug: 'mix' },
  { name: 'Cue', slug: 'cue' },
  { name: 'WellKnown', slug: '.well-known/radio.json' },
] as const

/** BindingPoint methods. Tune the station, never transmit a broadcast. */
export const UNREAL_RADIO_METHODS = [
  'Tune',
  'Broadcast',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — radio, tuner, station, band. */
export const UNREAL_RADIO_TRACKS = ['Radio', 'Tuner', 'Station', 'Band'] as const

const RADIO = `https://${UNREAL_RADIO_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const radioHrefOf = (slug: string): string => new URL(slug, RADIO).href

/** Unreal radio. Tuner empty. Pixel Streaming opens this origin. */
export const qpuUnrealRadioOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/radio', `${ORIGIN}/`).href
  const bands = UNREAL_RADIO_BANDS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_RADIO_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: radioHrefOf(row.slug),
  }))
  const methods = UNREAL_RADIO_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_RADIO_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const tuner = { name: 'Tuner' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_RADIO_HOST }
  const holds =
    bands.length === VE_FACES &&
    bands.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    tuner.seat === 'empty' &&
    tuner.host === UNREAL_RADIO_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_RADIO_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal radio',
    kind: 'radio' as const,
    holds,
    seat: qpuSeatOf().seat,
    tuner,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    bands,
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

export const qpuUnrealRadioHolds = (r = qpuUnrealRadioOf()): boolean =>
  r.holds === true &&
  r.kind === 'radio' &&
  r.seat === 'empty' &&
  r.tuner.seat === 'empty' &&
  r.tuner.host === UNREAL_RADIO_HOST &&
  r.bands[0]!.name === 'Radio' &&
  r.bands[0]!.plugin === 'Rendering' &&
  r.census[0]!.slug === 'tuner' &&
  r.census.every((row) => new URL(row.href).hostname === UNREAL_RADIO_HOST) &&
  r.methods[0]!.point === 'CPU' &&
  r.tracks[1]!.name === 'Tuner' &&
  new URL(r.streaming.href).pathname === '/radio'
