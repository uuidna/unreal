import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, SEAL_TEN, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_POEMS_CENSUS, UNREAL_POEMS_METHODS, UNREAL_POEMS_TRACKS,
  qpuSixteenNOf, qpuTenNOf, qpuUnrealPoemsHolds, qpuUnrealPoemsOf,
} from './poems.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal combinatorial book occupies fourteen lines, ten sonnets, 10^14 seats; verse empty', () => {
  const p = qpuUnrealPoemsOf()
  assert.equal(p.product, 'Unreal combinatorial book')
  assert.equal(p.kind, 'poems')
  assert.equal(p.seat, qpuSeatOf().seat)
  assert.equal(p.verse.seat, 'empty')
  assert.equal(p.editor.seat, 'empty')
  assert.equal(p.lines.length, VE_FACES)
  assert.equal(p.lines.length, UNREAL_PLUGINS.length)
  assert.equal(p.lines[0]!.plugin, 'Rendering')
  assert.equal(p.sonnets.length, SEAL_TEN.length)
  assert.equal(p.sonnets.length, 10)
  assert.equal(p.census.length, HANDLE_HEXBITS)
  assert.equal(p.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(p.census.map((c) => c.slug), UNREAL_POEMS_CENSUS.map((c) => c.slug))
  for (const row of p.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'en.wikipedia.org')
    assert.equal(u.pathname, `/wiki/${row.slug}`)
  }
  assert.equal(p.methods.length, QPU_POINTS.length)
  assert.deepEqual(p.methods.map((m) => m.name), [...UNREAL_POEMS_METHODS])
  assert.equal(p.methods[1]!.point, 'GPU')
  assert.equal(p.tracks.length, TETRA)
  assert.deepEqual(p.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(p.tracks.map((t) => t.name), [...UNREAL_POEMS_TRACKS])
  assert.equal(qpuTenNOf(VE_FACES), 100000000000000)
  assert.equal(qpuSixteenNOf(HANDLE_HEXBITS), 4294967296)
  assert.equal(p.volume, 100000000000000)
  assert.ok(p.volume > p.handleSpan)
  assert.equal(p.beats, 140)
  assert.equal(new URL(p.wiki).pathname, '/wiki/A_Hundred_Thousand_Billion_Poems')
  assert.equal(new URL(p.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(p.streaming.href).pathname, '/poems')
  assert.equal(qpuUnrealPoemsHolds(p), true)
})

test('GET /poems and /sonnet and MCP qpu_poems match; no verse in the body', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/poems`))
  assert.equal(res.status, 200)
  const body = await res.json() as {
    holds: boolean
    product: string
    volume: number
    verse: { seat: string }
    census: { href: string }[]
    lines: unknown[]
  }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal combinatorial book')
  assert.equal(body.verse.seat, 'empty')
  assert.equal(body.lines.length, VE_FACES)
  assert.equal(body.volume, 100000000000000)
  assert.equal(new URL(body.census[0]!.href).hostname, 'en.wikipedia.org')
  const text = JSON.stringify(body)
  assert.equal(text.includes('le prince'), false)
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/sonnet`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'poems')
  const mcp = await qpuMcpCall('qpu_poems', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'poems')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_sonnet', {}) as { product: string }
  assert.equal(named.product, 'Unreal combinatorial book')
})
