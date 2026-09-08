import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_GRAPH_CENSUS, UNREAL_GRAPH_METHODS, UNREAL_GRAPH_NODES, UNREAL_GRAPH_TRACKS,
  qpuUnrealGraphHolds, qpuUnrealGraphOf,
} from './graph.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal graph occupies fourteen nodes, eight Epic docs, five methods', () => {
  const g = qpuUnrealGraphOf()
  assert.equal(g.product, 'Unreal graph')
  assert.equal(g.kind, 'graph')
  assert.equal(g.seat, qpuSeatOf().seat)
  assert.equal(g.pin.seat, 'empty')
  assert.equal(g.editor.seat, 'empty')
  assert.equal(g.nodes.length, VE_FACES)
  assert.equal(g.nodes.length, UNREAL_PLUGINS.length)
  assert.equal(g.nodes[0]!.name, 'Blueprint')
  assert.equal(g.nodes[0]!.plugin, 'Rendering')
  assert.equal(g.census.length, HANDLE_HEXBITS)
  assert.equal(g.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(g.census.map((c) => c.slug), UNREAL_GRAPH_CENSUS.map((c) => c.slug))
  for (const row of g.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(g.methods.length, QPU_POINTS.length)
  assert.deepEqual(g.methods.map((m) => m.name), [...UNREAL_GRAPH_METHODS])
  assert.equal(g.methods[1]!.point, 'GPU')
  assert.equal(g.tracks.length, TETRA)
  assert.deepEqual(g.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(g.tracks.map((t) => t.name), [...UNREAL_GRAPH_TRACKS])
  assert.equal(UNREAL_GRAPH_NODES.length, VE_FACES)
  assert.equal(new URL(g.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(g.streaming.href).pathname, '/graph')
  assert.equal(qpuUnrealGraphHolds(g), true)
})

test('GET /graph and /nodes and MCP qpu_graph match; /music /strategies /art stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/graph`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; nodes: unknown[]; census: { href: string }[]; pin: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal graph')
  assert.equal(body.pin.seat, 'empty')
  assert.equal(body.nodes.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/nodes`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'graph')
  const music = await handleQpuFetch(new Request(`https://${QPU_HOST}/music`))
  assert.equal(music.status, 200)
  assert.notEqual((await music.json() as { kind?: string }).kind, 'graph')
  const strategies = await handleQpuFetch(new Request(`https://${QPU_HOST}/strategies`))
  assert.equal(strategies.status, 200)
  assert.notEqual((await strategies.json() as { kind?: string }).kind, 'graph')
  const art = await handleQpuFetch(new Request(`https://${QPU_HOST}/art`))
  assert.equal(art.status, 200)
  assert.notEqual((await art.json() as { kind?: string }).kind, 'graph')
  const mcp = await qpuMcpCall('qpu_graph', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'graph')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_nodes', {}) as { product: string }
  assert.equal(named.product, 'Unreal graph')
})
