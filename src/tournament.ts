// tournament — Unreal Tournament. Ladder occupies VE faces; teams occupy tetrahedra. Match seat empty.
// Desk wiring. Numbers and addresses. Hardware QPU lane stays empty.
import {
  COINS, HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import { UNREAL_PLUGINS } from './unreal.js'
import { qpuUnrealPlayerHolds, qpuUnrealPlayerOf } from './player.js'

/** Classic tournament modes — BindingPoint pentagram. */
export const UNREAL_TOURNAMENT_MODES = [
  'DeathMatch',
  'CaptureTheFlag',
  'Domination',
  'Assault',
  'LastManStanding',
] as const

/** Two armies — inner tetra Red, outer tetra Blue. */
export const UNREAL_TOURNAMENT_TEAMS = ['Red', 'Blue'] as const

const ORIGIN = `https://${QPU_HOST}`

/** Unreal Tournament. Fourteen ladder rounds, eight empty slots, two tetra teams. Pawn stays empty. */
export const qpuUnrealTournamentOf = (at = 0) => {
  const player = qpuUnrealPlayerOf(at)
  const href = new URL('/tournament', `${ORIGIN}/`).href
  const modes = UNREAL_TOURNAMENT_MODES.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: player.play[i]!.name,
  }))
  const teams = UNREAL_TOURNAMENT_TEAMS.map((name, i) => ({
    name,
    tetra: i === 0 ? ('inner' as const) : ('outer' as const),
    rotor: i === 0 ? player.peers[0]!.rotor : player.peers[1]!.rotor,
    slots: TETRA,
  }))
  const slots = Array.from({ length: HANDLE_HEXBITS }, (_, i) => {
    const red = i < TETRA
    return {
      slot: i,
      team: red ? UNREAL_TOURNAMENT_TEAMS[0]! : UNREAL_TOURNAMENT_TEAMS[1]!,
      tetra: red ? ('inner' as const) : ('outer' as const),
      rotor: red ? teams[0]!.rotor : teams[1]!.rotor,
      seat: 'empty' as const,
      admits: 'nothing' as const,
    }
  })
  const ladder = UNREAL_PLUGINS.map((arena, i) => ({
    round: i,
    face: i,
    arena,
    mode: UNREAL_TOURNAMENT_MODES[i % UNREAL_TOURNAMENT_MODES.length]!,
  }))
  const round = ladder[player.k]!
  const match = { seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    modes.length === QPU_POINTS.length &&
    teams.length === COINS &&
    teams[0]!.slots === TETRA &&
    teams[1]!.slots === TETRA &&
    slots.length === HANDLE_HEXBITS &&
    slots.every((s) => s.seat === 'empty') &&
    slots.filter((s) => s.team === 'Red').length === TETRA &&
    slots.filter((s) => s.team === 'Blue').length === TETRA &&
    ladder.length === VE_FACES &&
    round.face === player.k &&
    player.pawn.seat === 'empty' &&
    match.seat === 'empty' &&
    qpuUnrealPlayerHolds(qpuUnrealPlayerOf(0)) &&
    player.holds &&
    new URL(href).protocol === 'https:' &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal Tournament',
    kind: 'tournament' as const,
    holds,
    at: player.at,
    k: player.k,
    round,
    match,
    modes,
    teams,
    slots,
    ladder,
    player: player.product,
    pawn: player.pawn,
    engine: player.engine,
    editor: player.editor,
    firmware: player.firmware,
    streaming: { ...player.streaming, href },
    chip: qpuSeatOf(),
    faces: VE_FACES,
    handle: HANDLE_HEXBITS,
    tetra: TETRA,
  }
}

export const qpuUnrealTournamentHolds = (t = qpuUnrealTournamentOf(0)): boolean =>
  t.holds === true &&
  t.kind === 'tournament' &&
  t.match.seat === 'empty' &&
  t.pawn.seat === 'empty' &&
  t.k === 0 &&
  t.round.arena === 'Rendering' &&
  t.round.mode === 'DeathMatch' &&
  t.ladder.length === VE_FACES &&
  t.slots.length === HANDLE_HEXBITS &&
  new URL(t.streaming.href).pathname === '/tournament'
