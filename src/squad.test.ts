import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_SQUAD_CENSUS, UNREAL_SQUAD_METHODS, UNREAL_SQUAD_POSITIONS, UNREAL_SQUAD_TRACKS,
  qpuUnrealSquadHolds, qpuUnrealSquadOf,
} from './squad.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal tournament player roles occupy fourteen positions, eight Epic docs, five methods', () => {
  const s = qpuUnrealSquadOf()
  assert.equal(s.product, 'Unreal tournament player roles')
  assert.equal(s.kind, 'squad')
  assert.equal(s.seat, qpuSeatOf().seat)
  assert.equal(s.position.seat, 'empty')
  assert.equal(s.editor.seat, 'empty')
  assert.equal(s.positions.length, VE_FACES)
  assert.equal(s.positions.length, UNREAL_PLUGINS.length)
  assert.equal(s.positions[0]!.name, 'Assault')
  assert.equal(s.positions[0]!.plugin, 'Rendering')
  assert.equal(s.census.length, HANDLE_HEXBITS)
  assert.equal(s.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(s.census.map((row) => row.slug), UNREAL_SQUAD_CENSUS.map((row) => row.slug))
  for (const row of s.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(s.methods.length, QPU_POINTS.length)
  assert.deepEqual(s.methods.map((m) => m.name), [...UNREAL_SQUAD_METHODS])
  assert.equal(s.methods[1]!.point, 'GPU')
  assert.equal(s.tracks.length, TETRA)
  assert.deepEqual(s.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(s.tracks.map((t) => t.name), [...UNREAL_SQUAD_TRACKS])
  assert.equal(UNREAL_SQUAD_POSITIONS.length, VE_FACES)
  assert.equal(new URL(s.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(s.streaming.href).pathname, '/squad')
  assert.equal(qpuUnrealSquadHolds(s), true)
})

test('GET /squad and /lineup and MCP qpu_squad match; /player /tournament /design stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/squad`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; positions: unknown[]; census: { href: string }[]; position: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal tournament player roles')
  assert.equal(body.position.seat, 'empty')
  assert.equal(body.positions.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/lineup`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'squad')
  const player = await handleQpuFetch(new Request(`https://${QPU_HOST}/player`))
  assert.equal(player.status, 200)
  assert.notEqual((await player.json() as { kind?: string }).kind, 'squad')
  const tournament = await handleQpuFetch(new Request(`https://${QPU_HOST}/tournament`))
  assert.equal(tournament.status, 200)
  assert.notEqual((await tournament.json() as { kind?: string }).kind, 'squad')
  const design = await handleQpuFetch(new Request(`https://${QPU_HOST}/design`))
  assert.equal(design.status, 200)
  assert.equal((await design.json() as { kind?: string }).kind, 'design')
  const mcp = await qpuMcpCall('qpu_squad', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'squad')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_lineup', {}) as { product: string }
  assert.equal(named.product, 'Unreal tournament player roles')
})
