import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { QPU_LIVE_MS } from './live.js'
import {
  UNREAL_TOURNAMENT_MODES, UNREAL_TOURNAMENT_TEAMS,
  qpuUnrealTournamentHolds, qpuUnrealTournamentOf,
} from './tournament.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal Tournament occupies five modes, two tetra teams, fourteen ladder rounds; match empty', () => {
  const t = qpuUnrealTournamentOf(0)
  assert.equal(t.product, 'Unreal Tournament')
  assert.equal(t.kind, 'tournament')
  assert.equal(t.match.seat, qpuSeatOf().seat)
  assert.equal(t.pawn.seat, 'empty')
  assert.equal(t.editor.seat, 'empty')
  assert.equal(t.modes.length, QPU_POINTS.length)
  assert.deepEqual(t.modes.map((m) => m.name), [...UNREAL_TOURNAMENT_MODES])
  assert.equal(t.modes[0]!.point, 'CPU')
  assert.equal(t.teams.length, UNREAL_TOURNAMENT_TEAMS.length)
  assert.equal(t.teams[0]!.tetra, 'inner')
  assert.equal(t.teams[0]!.rotor, 'CPU')
  assert.equal(t.teams[1]!.tetra, 'outer')
  assert.equal(t.teams[1]!.rotor, 'GPU')
  assert.equal(t.slots.length, HANDLE_HEXBITS)
  assert.equal(t.slots.filter((s) => s.team === 'Red').length, TETRA)
  assert.equal(t.slots.filter((s) => s.team === 'Blue').length, TETRA)
  assert.ok(t.slots.every((s) => s.seat === 'empty'))
  assert.equal(t.ladder.length, VE_FACES)
  assert.equal(t.round.arena, 'Rendering')
  assert.equal(t.round.mode, 'DeathMatch')
  assert.equal(new URL(t.streaming.href).pathname, '/tournament')
  assert.equal(qpuUnrealTournamentHolds(t), true)
  const later = qpuUnrealTournamentOf(QPU_LIVE_MS)
  assert.equal(later.k, 1)
  assert.equal(later.round.arena, 'Physics')
  assert.equal(later.round.mode, 'CaptureTheFlag')
})

test('GET /tournament and MCP qpu_tournament return the ladder occupancy', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/tournament?at=0`))
  assert.equal(res.status, 200)
  const body = await res.json() as { product: string; match: { seat: string }; ladder: unknown[]; holds: boolean }
  assert.equal(body.product, 'Unreal Tournament')
  assert.equal(body.match.seat, 'empty')
  assert.equal(body.ladder.length, VE_FACES)
  assert.equal(body.holds, true)
  const mcp = await qpuMcpCall('qpu_tournament', { at: 1000 }) as { k: number; round: { mode: string } }
  assert.equal(mcp.k, 1)
  assert.equal(mcp.round.mode, 'CaptureTheFlag')
})
