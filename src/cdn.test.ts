import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_CDN_CENSUS, UNREAL_CDN_EDGES, UNREAL_CDN_HOST, UNREAL_CDN_METHODS, UNREAL_CDN_TRACKS,
  qpuUnrealCdnHolds, qpuUnrealCdnOf,
} from './cdn.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal CDN occupies fourteen edges, eight cdn.uuidna.com tiles, five methods', () => {
  const c = qpuUnrealCdnOf()
  assert.equal(c.product, 'Unreal CDN')
  assert.equal(c.kind, 'cdn')
  assert.equal(c.seat, qpuSeatOf().seat)
  assert.equal(c.origin.seat, 'empty')
  assert.equal(c.origin.host, UNREAL_CDN_HOST)
  assert.equal(c.origin.host, 'cdn.uuidna.com')
  assert.equal(c.editor.seat, 'empty')
  assert.equal(c.edges.length, VE_FACES)
  assert.equal(c.edges.length, UNREAL_PLUGINS.length)
  assert.equal(c.edges[0]!.name, 'Origin')
  assert.equal(c.edges[0]!.plugin, 'Rendering')
  assert.equal(c.census.length, HANDLE_HEXBITS)
  assert.equal(c.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(c.census.map((row) => row.slug), UNREAL_CDN_CENSUS.map((row) => row.slug))
  for (const row of c.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'cdn.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(c.methods.length, QPU_POINTS.length)
  assert.deepEqual(c.methods.map((m) => m.name), [...UNREAL_CDN_METHODS])
  assert.equal(c.methods[1]!.point, 'GPU')
  assert.equal(c.tracks.length, TETRA)
  assert.deepEqual(c.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(c.tracks.map((t) => t.name), [...UNREAL_CDN_TRACKS])
  assert.equal(UNREAL_CDN_EDGES.length, VE_FACES)
  assert.equal(new URL(c.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(c.streaming.href).pathname, '/cdn')
  assert.equal(qpuUnrealCdnHolds(c), true)
})

test('GET /cdn and /cache and MCP qpu_cdn match; /scale /icons /fonts stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/cdn`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; edges: unknown[]; census: { href: string }[]; origin: { seat: string; host: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal CDN')
  assert.equal(body.origin.seat, 'empty')
  assert.equal(body.origin.host, 'cdn.uuidna.com')
  assert.equal(body.edges.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'cdn.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/cache`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'cdn')
  const scale = await handleQpuFetch(new Request(`https://${QPU_HOST}/scale`))
  assert.equal(scale.status, 200)
  assert.notEqual((await scale.json() as { kind?: string }).kind, 'cdn')
  const icons = await handleQpuFetch(new Request(`https://${QPU_HOST}/icons`))
  assert.equal(icons.status, 200)
  assert.notEqual((await icons.json() as { kind?: string }).kind, 'cdn')
  const fonts = await handleQpuFetch(new Request(`https://${QPU_HOST}/fonts`))
  assert.equal(fonts.status, 200)
  assert.notEqual((await fonts.json() as { kind?: string }).kind, 'cdn')
  const mcp = await qpuMcpCall('qpu_cdn', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'cdn')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_cache', {}) as { product: string }
  assert.equal(named.product, 'Unreal CDN')
})
