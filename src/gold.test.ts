import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_GOLD_CENSUS, UNREAL_GOLD_HOST, UNREAL_GOLD_METHODS, UNREAL_GOLD_TRACKS, UNREAL_GOLD_VEINS,
  qpuUnrealGoldHolds, qpuUnrealGoldOf,
} from './gold.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal gold occupies fourteen veins, eight mine.uuidna.com tiles, five methods', () => {
  const g = qpuUnrealGoldOf()
  assert.equal(g.product, 'Unreal gold')
  assert.equal(g.kind, 'gold')
  assert.equal(g.seat, qpuSeatOf().seat)
  assert.equal(g.vein.seat, 'empty')
  assert.equal(g.vein.host, UNREAL_GOLD_HOST)
  assert.equal(g.vein.host, 'mine.uuidna.com')
  assert.equal(g.editor.seat, 'empty')
  assert.equal(g.veins.length, VE_FACES)
  assert.equal(g.veins.length, UNREAL_PLUGINS.length)
  assert.equal(g.veins[0]!.name, 'Gold')
  assert.equal(g.veins[0]!.plugin, 'Rendering')
  assert.equal(g.census.length, HANDLE_HEXBITS)
  assert.equal(g.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(g.census.map((row) => row.slug), UNREAL_GOLD_CENSUS.map((row) => row.slug))
  for (const row of g.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'mine.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(g.methods.length, QPU_POINTS.length)
  assert.deepEqual(g.methods.map((m) => m.name), [...UNREAL_GOLD_METHODS])
  assert.equal(g.methods[1]!.point, 'GPU')
  assert.equal(g.tracks.length, TETRA)
  assert.deepEqual(g.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(g.tracks.map((t) => t.name), [...UNREAL_GOLD_TRACKS])
  assert.equal(UNREAL_GOLD_VEINS.length, VE_FACES)
  assert.equal(new URL(g.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(g.streaming.href).pathname, '/gold')
  assert.equal(qpuUnrealGoldHolds(g), true)
})

test('GET /gold and /ore and MCP qpu_gold match; /graph /audit /og stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/gold`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; veins: unknown[]; census: { href: string }[]; vein: { seat: string; host: string }; kind: string }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal gold')
  assert.equal(body.kind, 'gold')
  assert.equal(body.vein.seat, 'empty')
  assert.equal(body.vein.host, 'mine.uuidna.com')
  assert.equal(body.veins.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'mine.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/ore`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'gold')
  const graph = await handleQpuFetch(new Request(`https://${QPU_HOST}/graph`))
  assert.equal(graph.status, 200)
  assert.notEqual((await graph.json() as { kind?: string }).kind, 'gold')
  const audit = await handleQpuFetch(new Request(`https://${QPU_HOST}/audit`))
  assert.equal(audit.status, 200)
  assert.notEqual((await audit.json() as { kind?: string }).kind, 'gold')
  const og = await handleQpuFetch(new Request(`https://${QPU_HOST}/og`))
  assert.equal(og.status, 200)
  const mcp = await qpuMcpCall('qpu_gold', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'gold')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_ore', {}) as { product: string }
  assert.equal(named.product, 'Unreal gold')
})
