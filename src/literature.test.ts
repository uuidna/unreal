import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_LITERATURE_CENSUS, UNREAL_LITERATURE_FOLIOS, UNREAL_LITERATURE_METHODS, UNREAL_LITERATURE_TRACKS,
  qpuUnrealLiteratureHolds, qpuUnrealLiteratureOf,
} from './literature.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal literature occupies fourteen folios, eight Epic docs, five methods', () => {
  const l = qpuUnrealLiteratureOf()
  assert.equal(l.product, 'Unreal literature')
  assert.equal(l.kind, 'literature')
  assert.equal(l.seat, qpuSeatOf().seat)
  assert.equal(l.page.seat, 'empty')
  assert.equal(l.editor.seat, 'empty')
  assert.equal(l.folios.length, VE_FACES)
  assert.equal(l.folios.length, UNREAL_PLUGINS.length)
  assert.equal(l.folios[0]!.name, 'Dialogue')
  assert.equal(l.folios[0]!.plugin, 'Rendering')
  assert.equal(l.census.length, HANDLE_HEXBITS)
  assert.equal(l.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(l.census.map((c) => c.slug), UNREAL_LITERATURE_CENSUS.map((c) => c.slug))
  for (const row of l.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(l.methods.length, QPU_POINTS.length)
  assert.deepEqual(l.methods.map((m) => m.name), [...UNREAL_LITERATURE_METHODS])
  assert.equal(l.methods[1]!.point, 'GPU')
  assert.equal(l.tracks.length, TETRA)
  assert.deepEqual(l.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(l.tracks.map((t) => t.name), [...UNREAL_LITERATURE_TRACKS])
  assert.equal(UNREAL_LITERATURE_FOLIOS.length, VE_FACES)
  assert.equal(new URL(l.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(l.streaming.href).pathname, '/literature')
  assert.equal(qpuUnrealLiteratureHolds(l), true)
})

test('GET /literature and /narrative and MCP qpu_literature match; /poems stays the combinatorial book', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/literature`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; folios: unknown[]; census: { href: string }[]; page: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal literature')
  assert.equal(body.page.seat, 'empty')
  assert.equal(body.folios.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/narrative`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'literature')
  const poems = await handleQpuFetch(new Request(`https://${QPU_HOST}/poems`))
  assert.equal(poems.status, 200)
  const book = await poems.json() as { kind: string }
  assert.equal(book.kind, 'poems')
  const mcp = await qpuMcpCall('qpu_literature', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'literature')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_narrative', {}) as { product: string }
  assert.equal(named.product, 'Unreal literature')
})
