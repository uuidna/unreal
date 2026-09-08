import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_TRANSLATOR_CENSUS, UNREAL_TRANSLATOR_CULTURES, UNREAL_TRANSLATOR_METHODS, UNREAL_TRANSLATOR_TRACKS,
  qpuUnrealTranslatorHolds, qpuUnrealTranslatorOf,
} from './translator.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal translator occupies fourteen cultures, eight Epic docs, five methods', () => {
  const t = qpuUnrealTranslatorOf()
  assert.equal(t.product, 'Unreal translator')
  assert.equal(t.kind, 'translator')
  assert.equal(t.seat, qpuSeatOf().seat)
  assert.equal(t.culture.seat, 'empty')
  assert.equal(t.editor.seat, 'empty')
  assert.equal(t.cultures.length, VE_FACES)
  assert.equal(t.cultures.length, UNREAL_PLUGINS.length)
  assert.equal(t.cultures[0]!.name, 'Culture')
  assert.equal(t.cultures[0]!.plugin, 'Rendering')
  assert.equal(t.census.length, HANDLE_HEXBITS)
  assert.equal(t.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(t.census.map((c) => c.slug), UNREAL_TRANSLATOR_CENSUS.map((c) => c.slug))
  for (const row of t.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(t.methods.length, QPU_POINTS.length)
  assert.deepEqual(t.methods.map((m) => m.name), [...UNREAL_TRANSLATOR_METHODS])
  assert.equal(t.methods[1]!.point, 'GPU')
  assert.equal(t.tracks.length, TETRA)
  assert.deepEqual(t.tracks.map((row) => row.stream), [...UNREAL_STREAMS])
  assert.deepEqual(t.tracks.map((row) => row.name), [...UNREAL_TRANSLATOR_TRACKS])
  assert.equal(UNREAL_TRANSLATOR_CULTURES.length, VE_FACES)
  assert.equal(new URL(t.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(t.streaming.href).pathname, '/translator')
  assert.equal(qpuUnrealTranslatorHolds(t), true)
})

test('GET /translator and /locale and MCP qpu_translator match; /literature stays narrative', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/translator`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; cultures: unknown[]; census: { href: string }[]; culture: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal translator')
  assert.equal(body.culture.seat, 'empty')
  assert.equal(body.cultures.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/locale`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'translator')
  const lit = await handleQpuFetch(new Request(`https://${QPU_HOST}/literature`))
  assert.equal(lit.status, 200)
  const book = await lit.json() as { kind: string }
  assert.equal(book.kind, 'literature')
  const mcp = await qpuMcpCall('qpu_translator', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'translator')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_locale', {}) as { product: string }
  assert.equal(named.product, 'Unreal translator')
})
