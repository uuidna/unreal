import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_DOC_CENSUS, UNREAL_DOC_METHODS, UNREAL_DOC_SHELVES, UNREAL_DOC_TRACKS,
  qpuUnrealDocsHolds, qpuUnrealDocsOf,
} from './docs.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal docs occupy fourteen shelves, eight Epic docs, five methods', () => {
  const d = qpuUnrealDocsOf()
  assert.equal(d.product, 'Unreal docs')
  assert.equal(d.kind, 'docs')
  assert.equal(d.seat, qpuSeatOf().seat)
  assert.equal(d.shelf.seat, 'empty')
  assert.equal(d.editor.seat, 'empty')
  assert.equal(d.shelves.length, VE_FACES)
  assert.equal(d.shelves.length, UNREAL_PLUGINS.length)
  assert.equal(d.shelves[0]!.name, 'GettingStarted')
  assert.equal(d.shelves[0]!.plugin, 'Rendering')
  assert.equal(d.census.length, HANDLE_HEXBITS)
  assert.equal(d.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(d.census.map((c) => c.slug), UNREAL_DOC_CENSUS.map((c) => c.slug))
  for (const row of d.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(d.methods.length, QPU_POINTS.length)
  assert.deepEqual(d.methods.map((m) => m.name), [...UNREAL_DOC_METHODS])
  assert.equal(d.methods[1]!.point, 'GPU')
  assert.equal(d.tracks.length, TETRA)
  assert.deepEqual(d.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(d.tracks.map((t) => t.name), [...UNREAL_DOC_TRACKS])
  assert.equal(UNREAL_DOC_SHELVES.length, VE_FACES)
  assert.equal(new URL(d.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(d.streaming.href).pathname, '/docs')
  assert.equal(qpuUnrealDocsHolds(d), true)
})

test('GET /docs and /guides and MCP qpu_docs match; /paper and /manual stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/docs`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; shelves: unknown[]; census: { href: string }[]; shelf: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal docs')
  assert.equal(body.shelf.seat, 'empty')
  assert.equal(body.shelves.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/guides`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'docs')
  const paper = await handleQpuFetch(new Request(`https://${QPU_HOST}/paper`))
  assert.notEqual((await paper.json() as { kind?: string }).kind, 'docs')
  const manual = await handleQpuFetch(new Request(`https://${QPU_HOST}/manual`))
  assert.notEqual((await manual.json() as { kind?: string }).kind, 'docs')
  const mcp = await qpuMcpCall('qpu_docs', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'docs')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_guides', {}) as { product: string }
  assert.equal(named.product, 'Unreal docs')
})
