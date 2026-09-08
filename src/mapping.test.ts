import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_BINDING_CENSUS, UNREAL_BINDING_METHODS, UNREAL_BINDING_TRACKS, UNREAL_BINDING_TRIGGERS,
  qpuUnrealBindingsHolds, qpuUnrealBindingsOf,
} from './mapping.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal bindings occupy fourteen triggers, eight Epic docs, five methods', () => {
  const m = qpuUnrealBindingsOf()
  assert.equal(m.product, 'Unreal bindings')
  assert.equal(m.kind, 'mapping')
  assert.equal(m.seat, qpuSeatOf().seat)
  assert.equal(m.mapper.seat, 'empty')
  assert.equal(m.editor.seat, 'empty')
  assert.equal(m.triggers.length, VE_FACES)
  assert.equal(m.triggers.length, UNREAL_PLUGINS.length)
  assert.equal(m.triggers[0]!.name, 'Started')
  assert.equal(m.triggers[0]!.plugin, 'Rendering')
  assert.equal(m.census.length, HANDLE_HEXBITS)
  assert.equal(m.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(m.census.map((c) => c.slug), UNREAL_BINDING_CENSUS.map((c) => c.slug))
  for (const row of m.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(m.methods.length, QPU_POINTS.length)
  assert.deepEqual(m.methods.map((row) => row.name), [...UNREAL_BINDING_METHODS])
  assert.equal(m.methods[1]!.point, 'GPU')
  assert.equal(m.tracks.length, TETRA)
  assert.deepEqual(m.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(m.tracks.map((t) => t.name), [...UNREAL_BINDING_TRACKS])
  assert.equal(UNREAL_BINDING_TRIGGERS.length, VE_FACES)
  assert.equal(new URL(m.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(m.streaming.href).pathname, '/mapping')
  assert.equal(qpuUnrealBindingsHolds(m), true)
})

test('GET /mapping and /input and MCP qpu_mapping match; /bindings stays the fused census', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/mapping`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; triggers: unknown[]; census: { href: string }[]; mapper: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal bindings')
  assert.equal(body.mapper.seat, 'empty')
  assert.equal(body.triggers.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/input`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'mapping')
  const cloud = await handleQpuFetch(new Request(`https://${QPU_HOST}/bindings`))
  assert.equal(cloud.status, 200)
  const fused = await cloud.json() as { fused: boolean; providers: string[] }
  assert.equal(fused.fused, true)
  assert.ok(fused.providers.includes('cloudflare'))
  const mcp = await qpuMcpCall('qpu_mapping', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'mapping')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_input', {}) as { product: string }
  assert.equal(named.product, 'Unreal bindings')
})
