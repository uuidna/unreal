import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_COLLECTION_CENSUS, UNREAL_COLLECTION_KINDS, UNREAL_COLLECTION_METHODS, UNREAL_COLLECTION_TRACKS,
  qpuUnrealCollectionsHolds, qpuUnrealCollectionsOf,
} from './collections.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal collections occupy fourteen kinds, eight Epic docs, five methods', () => {
  const c = qpuUnrealCollectionsOf()
  assert.equal(c.product, 'Unreal collections')
  assert.equal(c.kind, 'collections')
  assert.equal(c.seat, qpuSeatOf().seat)
  assert.equal(c.set.seat, 'empty')
  assert.equal(c.editor.seat, 'empty')
  assert.equal(c.kinds.length, VE_FACES)
  assert.equal(c.kinds.length, UNREAL_PLUGINS.length)
  assert.equal(c.kinds[0]!.name, 'Collection')
  assert.equal(c.kinds[0]!.plugin, 'Rendering')
  assert.equal(c.census.length, HANDLE_HEXBITS)
  assert.equal(c.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(c.census.map((row) => row.slug), UNREAL_COLLECTION_CENSUS.map((row) => row.slug))
  for (const row of c.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(c.methods.length, QPU_POINTS.length)
  assert.deepEqual(c.methods.map((m) => m.name), [...UNREAL_COLLECTION_METHODS])
  assert.equal(c.methods[1]!.point, 'GPU')
  assert.equal(c.tracks.length, TETRA)
  assert.deepEqual(c.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(c.tracks.map((t) => t.name), [...UNREAL_COLLECTION_TRACKS])
  assert.equal(UNREAL_COLLECTION_KINDS.length, VE_FACES)
  assert.equal(new URL(c.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(c.streaming.href).pathname, '/collections')
  assert.equal(qpuUnrealCollectionsHolds(c), true)
})

test('GET /collections and /sets and MCP qpu_collections match; /library /card /docs stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/collections`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; kinds: unknown[]; census: { href: string }[]; set: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal collections')
  assert.equal(body.set.seat, 'empty')
  assert.equal(body.kinds.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/sets`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'collections')
  const library = await handleQpuFetch(new Request(`https://${QPU_HOST}/library`))
  assert.equal(library.status, 200)
  assert.notEqual((await library.json() as { kind?: string }).kind, 'collections')
  const card = await handleQpuFetch(new Request(`https://${QPU_HOST}/card`))
  assert.equal(card.status, 200)
  assert.notEqual((await card.json() as { kind?: string }).kind, 'collections')
  const docs = await handleQpuFetch(new Request(`https://${QPU_HOST}/docs`))
  assert.equal(docs.status, 200)
  assert.notEqual((await docs.json() as { kind?: string }).kind, 'collections')
  const mcp = await qpuMcpCall('qpu_collections', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'collections')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_sets', {}) as { product: string }
  assert.equal(named.product, 'Unreal collections')
})
