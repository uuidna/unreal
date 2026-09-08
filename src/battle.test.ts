import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_BATTLE_ARENAS, UNREAL_BATTLE_CENSUS, UNREAL_BATTLE_METHODS, UNREAL_BATTLE_TRACKS,
  qpuUnrealBattleHolds, qpuUnrealBattleOf,
} from './battle.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal battle occupies fourteen arenas, eight Epic docs, five methods', () => {
  const b = qpuUnrealBattleOf()
  assert.equal(b.product, 'Unreal battle')
  assert.equal(b.kind, 'battle')
  assert.equal(b.seat, qpuSeatOf().seat)
  assert.equal(b.arena.seat, 'empty')
  assert.equal(b.editor.seat, 'empty')
  assert.equal(b.arenas.length, VE_FACES)
  assert.equal(b.arenas.length, UNREAL_PLUGINS.length)
  assert.equal(b.arenas[0]!.name, 'Combat')
  assert.equal(b.arenas[0]!.plugin, 'Rendering')
  assert.equal(b.census.length, HANDLE_HEXBITS)
  assert.equal(b.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(b.census.map((c) => c.slug), UNREAL_BATTLE_CENSUS.map((c) => c.slug))
  for (const row of b.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(b.methods.length, QPU_POINTS.length)
  assert.deepEqual(b.methods.map((m) => m.name), [...UNREAL_BATTLE_METHODS])
  assert.equal(b.methods[1]!.point, 'GPU')
  assert.equal(b.tracks.length, TETRA)
  assert.deepEqual(b.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(b.tracks.map((t) => t.name), [...UNREAL_BATTLE_TRACKS])
  assert.equal(UNREAL_BATTLE_ARENAS.length, VE_FACES)
  assert.equal(new URL(b.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(b.streaming.href).pathname, '/battle')
  assert.equal(qpuUnrealBattleHolds(b), true)
})

test('GET /battle and /combat and MCP qpu_battle match; /tournament stays the ladder', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/battle`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; arenas: unknown[]; census: { href: string }[]; arena: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal battle')
  assert.equal(body.arena.seat, 'empty')
  assert.equal(body.arenas.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/combat`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'battle')
  const tourney = await handleQpuFetch(new Request(`https://${QPU_HOST}/tournament`))
  assert.equal(tourney.status, 200)
  const ladder = await tourney.json() as { kind?: string; name?: string }
  assert.notEqual(ladder.kind, 'battle')
  const mcp = await qpuMcpCall('qpu_battle', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'battle')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_combat', {}) as { product: string }
  assert.equal(named.product, 'Unreal battle')
})
