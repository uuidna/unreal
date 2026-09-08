// player — Unreal QPU Player. Pixel Streaming plays the occupancy movie. Pawn stays empty.
// Desk wiring. Numbers and addresses. Hardware QPU lane stays empty.
import {
  COINS, QPU_HOST, QPU_POINTS, TETRA, TRINITY, VE_FACES, qpuSeatOf,
} from './hologram.js'
import { QPU_LIVE_MS, qpuLiveHolds, qpuLiveOf } from './live.js'
import {
  UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Game Framework roles — BindingPoint pentagram. Every seat stays empty. */
export const UNREAL_PLAYER_ROLES = [
  'PlayerController',
  'Pawn',
  'PlayerState',
  'GameMode',
  'PlayerCameraManager',
] as const

/** Pixel Streaming trinity — Streamer, Signalling, Player. */
export const UNREAL_PIXEL = ['Streamer', 'Signalling', 'Player'] as const

const ORIGIN = `https://${QPU_HOST}`

/** Unreal QPU Player. WebBrowserWidget opens /player. Pawn and controller admit nothing. */
export const qpuUnrealPlayerOf = (at = 0) => {
  const engine = qpuUnrealEngineOf()
  const live = qpuLiveOf(at)
  const href = new URL('/player', `${ORIGIN}/`).href
  const roles = UNREAL_PLAYER_ROLES.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
    seat: 'empty' as const,
    admits: 'nothing' as const,
  }))
  const pixel = UNREAL_PIXEL.map((name, i) => ({
    name,
    door: (['/', '/sse', '/player'] as const)[i]!,
  }))
  const peers = [
    { name: 'LocalPlayer' as const, rotor: engine.experience.inner.rotor },
    { name: 'PixelStreamingPlayer' as const, rotor: engine.experience.outer.rotor },
  ]
  const pawn = { name: 'Pawn' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const controller = { name: 'PlayerController' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const plugin = UNREAL_PLUGINS[live.k]!
  const stream = UNREAL_STREAMS[live.k % TETRA]!
  const holds =
    roles.length === QPU_POINTS.length &&
    roles.every((r) => r.seat === 'empty') &&
    pixel.length === TRINITY &&
    peers.length === COINS &&
    peers[0]!.rotor === 'CPU' &&
    peers[1]!.rotor === 'GPU' &&
    pawn.seat === 'empty' &&
    controller.seat === 'empty' &&
    engine.streams.length === TETRA &&
    live.faces === VE_FACES &&
    live.k === ((Math.floor((at < 0 ? 0 : at) / QPU_LIVE_MS) % VE_FACES + VE_FACES) % VE_FACES) &&
    qpuUnrealEngineHolds(engine) &&
    qpuLiveHolds(live) &&
    engine.editor.seat === 'empty' &&
    engine.firmware.visible === false &&
    new URL(href).protocol === 'https:' &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal QPU Player',
    kind: 'player' as const,
    holds,
    playing: true as const,
    at: live.at,
    k: live.k,
    tickMs: QPU_LIVE_MS,
    plugin,
    stream,
    message: live.message,
    pawn,
    controller,
    editor: engine.editor,
    firmware: engine.firmware,
    roles,
    pixel,
    peers,
    streams: engine.streams,
    play: engine.play,
    live,
    engine: engine.product,
    chip: qpuSeatOf(),
    streaming: { ...engine.streaming, href },
    faces: VE_FACES,
  }
}

export const qpuUnrealPlayerHolds = (p = qpuUnrealPlayerOf(0)): boolean =>
  p.holds === true &&
  p.playing === true &&
  p.kind === 'player' &&
  p.pawn.seat === 'empty' &&
  p.controller.seat === 'empty' &&
  p.roles.length === QPU_POINTS.length &&
  p.pixel.length === TRINITY &&
  p.peers.length === COINS &&
  p.k === 0 &&
  p.plugin === 'Rendering' &&
  p.stream === 'Video' &&
  new URL(p.streaming.href).pathname === '/player'
