import { test } from 'node:test'
import assert from 'node:assert/strict'
import { QPU_HOST, QPU_POINTS, TETRA, TRINITY, VE_FACES, qpuSeatOf } from './hologram.js'
import { QPU_LIVE_MS } from './live.js'
import { UNREAL_PLAY, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_PIXEL, UNREAL_PLAYER_ROLES, qpuUnrealPlayerHolds, qpuUnrealPlayerOf,
} from './player.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal player occupies pentagram roles and Pixel Streaming trinity; pawn empty', () => {
  const p = qpuUnrealPlayerOf(0)
  assert.equal(p.product, 'Unreal QPU Player')
  assert.equal(p.kind, 'player')
  assert.equal(p.playing, true)
  assert.equal(p.k, 0)
  assert.equal(p.plugin, 'Rendering')
  assert.equal(p.stream, 'Video')
  assert.equal(p.tickMs, QPU_LIVE_MS)
  assert.equal(p.pawn.seat, qpuSeatOf().seat)
  assert.equal(p.controller.seat, 'empty')
  assert.equal(p.editor.seat, 'empty')
  assert.equal(p.firmware.visible, false)
  assert.equal(p.roles.length, QPU_POINTS.length)
  assert.equal(p.roles[0]!.name, 'PlayerController')
  assert.equal(p.roles[0]!.point, 'CPU')
  assert.equal(p.roles[1]!.name, 'Pawn')
  assert.equal(p.roles[1]!.play, UNREAL_PLAY[1])
  assert.deepEqual(p.roles.map((r) => r.seat), ['empty', 'empty', 'empty', 'empty', 'empty'])
  assert.equal(p.pixel.length, TRINITY)
  assert.deepEqual(p.pixel.map((x) => x.name), [...UNREAL_PIXEL])
  assert.equal(p.pixel[2]!.door, '/player')
  assert.equal(p.peers[0]!.rotor, 'CPU')
  assert.equal(p.peers[1]!.name, 'PixelStreamingPlayer')
  assert.equal(p.streams.length, TETRA)
  assert.deepEqual(p.streams.map((s) => s.name), [...UNREAL_STREAMS])
  assert.equal(UNREAL_PLAYER_ROLES.length, 5)
  assert.equal(new URL(p.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(p.streaming.href).pathname, '/player')
  assert.equal(qpuUnrealPlayerHolds(p), true)
  const later = qpuUnrealPlayerOf(QPU_LIVE_MS)
  assert.equal(later.k, 1)
  assert.equal(later.plugin, 'Physics')
  assert.equal(later.faces, VE_FACES)
})

test('GET /player and MCP qpu_player return the occupancy player', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/player?at=0`))
  assert.equal(res.status, 200)
  const body = await res.json() as { product: string; pawn: { seat: string }; k: number; holds: boolean }
  assert.equal(body.product, 'Unreal QPU Player')
  assert.equal(body.pawn.seat, 'empty')
  assert.equal(body.k, 0)
  assert.equal(body.holds, true)
  const mcp = await qpuMcpCall('qpu_player', { at: 1000 }) as { k: number; plugin: string; kind: string }
  assert.equal(mcp.kind, 'player')
  assert.equal(mcp.k, 1)
  assert.equal(mcp.plugin, 'Physics')
})
