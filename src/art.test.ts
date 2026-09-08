import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_ART_CENSUS, UNREAL_ART_LOOKS, UNREAL_ART_METHODS, UNREAL_ART_TRACKS,
  qpuUnrealArtHolds, qpuUnrealArtOf,
} from './art.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal art occupies fourteen looks, eight Epic docs, five methods', () => {
  const a = qpuUnrealArtOf()
  assert.equal(a.product, 'Unreal art')
  assert.equal(a.kind, 'art')
  assert.equal(a.seat, qpuSeatOf().seat)
  assert.equal(a.canvas.seat, 'empty')
  assert.equal(a.editor.seat, 'empty')
  assert.equal(a.looks.length, VE_FACES)
  assert.equal(a.looks.length, UNREAL_PLUGINS.length)
  assert.equal(a.looks[0]!.name, 'Material')
  assert.equal(a.looks[0]!.plugin, 'Rendering')
  assert.equal(a.census.length, HANDLE_HEXBITS)
  assert.equal(a.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(a.census.map((c) => c.slug), UNREAL_ART_CENSUS.map((c) => c.slug))
  for (const row of a.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(a.methods.length, QPU_POINTS.length)
  assert.deepEqual(a.methods.map((m) => m.name), [...UNREAL_ART_METHODS])
  assert.equal(a.methods[1]!.point, 'GPU')
  assert.equal(a.tracks.length, TETRA)
  assert.deepEqual(a.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(a.tracks.map((t) => t.name), [...UNREAL_ART_TRACKS])
  assert.equal(UNREAL_ART_LOOKS.length, VE_FACES)
  assert.equal(new URL(a.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(a.streaming.href).pathname, '/art')
  assert.equal(qpuUnrealArtHolds(a), true)
})

test('GET /art and /look and MCP qpu_art match', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/art`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; looks: unknown[]; census: { href: string }[]; canvas: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal art')
  assert.equal(body.canvas.seat, 'empty')
  assert.equal(body.looks.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/look`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'art')
  const mcp = await qpuMcpCall('qpu_art', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'art')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_look', {}) as { product: string }
  assert.equal(named.product, 'Unreal art')
})
