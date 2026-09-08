import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_WORLD_CENSUS, UNREAL_WORLD_LAYERS, UNREAL_WORLD_METHODS, UNREAL_WORLD_TRACKS,
  qpuUnrealWorldsHolds, qpuUnrealWorldsOf,
} from './worlds.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal worlds occupy fourteen layers, eight Epic docs, five methods', () => {
  const w = qpuUnrealWorldsOf()
  assert.equal(w.product, 'Unreal worlds')
  assert.equal(w.kind, 'worlds')
  assert.equal(w.seat, qpuSeatOf().seat)
  assert.equal(w.level.seat, 'empty')
  assert.equal(w.editor.seat, 'empty')
  assert.equal(w.layers.length, VE_FACES)
  assert.equal(w.layers.length, UNREAL_PLUGINS.length)
  assert.equal(w.layers[0]!.name, 'Persistent')
  assert.equal(w.layers[0]!.plugin, 'Rendering')
  assert.equal(w.census.length, HANDLE_HEXBITS)
  assert.equal(w.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(w.census.map((c) => c.slug), UNREAL_WORLD_CENSUS.map((c) => c.slug))
  for (const row of w.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(w.methods.length, QPU_POINTS.length)
  assert.deepEqual(w.methods.map((m) => m.name), [...UNREAL_WORLD_METHODS])
  assert.equal(w.methods[1]!.point, 'GPU')
  assert.equal(w.tracks.length, TETRA)
  assert.deepEqual(w.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(w.tracks.map((t) => t.name), [...UNREAL_WORLD_TRACKS])
  assert.equal(UNREAL_WORLD_LAYERS.length, VE_FACES)
  assert.equal(new URL(w.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(w.streaming.href).pathname, '/worlds')
  assert.equal(qpuUnrealWorldsHolds(w), true)
})

test('GET /worlds and /levels and MCP qpu_worlds match', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/worlds`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; layers: unknown[]; census: { href: string }[]; level: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal worlds')
  assert.equal(body.level.seat, 'empty')
  assert.equal(body.layers.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/levels`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'worlds')
  const mcp = await qpuMcpCall('qpu_worlds', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'worlds')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_levels', {}) as { product: string }
  assert.equal(named.product, 'Unreal worlds')
})
