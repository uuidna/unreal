import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_RELEASE_CENSUS, UNREAL_RELEASE_FEATURES, UNREAL_RELEASE_METHODS, UNREAL_RELEASE_TRACKS,
  qpuUnrealReleasesHolds, qpuUnrealReleasesOf,
} from './releases.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal releases occupy fourteen features, eight UE5 notes, five methods', () => {
  const r = qpuUnrealReleasesOf()
  assert.equal(r.product, 'Unreal releases')
  assert.equal(r.kind, 'releases')
  assert.equal(r.seat, qpuSeatOf().seat)
  assert.equal(r.channel.seat, 'empty')
  assert.equal(r.editor.seat, 'empty')
  assert.equal(r.features.length, VE_FACES)
  assert.equal(r.features.length, UNREAL_PLUGINS.length)
  assert.equal(r.features[0]!.name, 'Nanite')
  assert.equal(r.features[0]!.plugin, 'Rendering')
  assert.equal(r.census.length, HANDLE_HEXBITS)
  assert.equal(r.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(r.census.map((c) => c.slug), UNREAL_RELEASE_CENSUS.map((c) => c.slug))
  for (const row of r.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(r.methods.length, QPU_POINTS.length)
  assert.deepEqual(r.methods.map((m) => m.name), [...UNREAL_RELEASE_METHODS])
  assert.equal(r.methods[1]!.point, 'GPU')
  assert.equal(r.tracks.length, TETRA)
  assert.deepEqual(r.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(r.tracks.map((t) => t.name), [...UNREAL_RELEASE_TRACKS])
  assert.equal(UNREAL_RELEASE_FEATURES.length, VE_FACES)
  assert.equal(new URL(r.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(r.streaming.href).pathname, '/releases')
  assert.equal(qpuUnrealReleasesHolds(r), true)
})

test('GET /releases and /versions and MCP qpu_releases match', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/releases`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; features: unknown[]; census: { href: string }[]; channel: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal releases')
  assert.equal(body.channel.seat, 'empty')
  assert.equal(body.features.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/versions`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'releases')
  const mcp = await qpuMcpCall('qpu_releases', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'releases')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_versions', {}) as { product: string }
  assert.equal(named.product, 'Unreal releases')
})
