import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_SYMBOL_CENSUS, UNREAL_SYMBOL_METHODS, UNREAL_SYMBOL_NAMES, UNREAL_SYMBOL_TRACKS,
  qpuUnrealSymbolsHolds, qpuUnrealSymbolsOf,
} from './symbols.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('Unreal symbols occupy fourteen names, eight Epic docs, five methods', () => {
  const s = qpuUnrealSymbolsOf()
  assert.equal(s.product, 'Unreal symbols')
  assert.equal(s.kind, 'symbols')
  assert.equal(s.seat, qpuSeatOf().seat)
  assert.equal(s.stack.seat, 'empty')
  assert.equal(s.editor.seat, 'empty')
  assert.equal(s.names.length, VE_FACES)
  assert.equal(s.names.length, UNREAL_PLUGINS.length)
  assert.equal(s.names[0]!.name, 'Symbol')
  assert.equal(s.names[0]!.plugin, 'Rendering')
  assert.equal(s.census.length, HANDLE_HEXBITS)
  assert.equal(s.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(s.census.map((row) => row.slug), UNREAL_SYMBOL_CENSUS.map((row) => row.slug))
  for (const row of s.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(s.methods.length, QPU_POINTS.length)
  assert.deepEqual(s.methods.map((m) => m.name), [...UNREAL_SYMBOL_METHODS])
  assert.equal(s.methods[1]!.point, 'GPU')
  assert.equal(s.tracks.length, TETRA)
  assert.deepEqual(s.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(s.tracks.map((t) => t.name), [...UNREAL_SYMBOL_TRACKS])
  assert.equal(UNREAL_SYMBOL_NAMES.length, VE_FACES)
  assert.equal(new URL(s.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(s.streaming.href).pathname, '/symbols')
  assert.equal(qpuUnrealSymbolsHolds(s), true)
})

test('GET /symbols and /sigils and MCP qpu_symbols match; /icons /glyphs /insights stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/symbols`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; names: unknown[]; census: { href: string }[]; stack: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal symbols')
  assert.equal(body.stack.seat, 'empty')
  assert.equal(body.names.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/sigils`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'symbols')
  const icons = await handleQpuFetch(new Request(`https://${QPU_HOST}/icons`))
  assert.equal(icons.status, 200)
  assert.notEqual((await icons.json() as { kind?: string }).kind, 'symbols')
  const glyphs = await handleQpuFetch(new Request(`https://${QPU_HOST}/glyphs`))
  assert.equal(glyphs.status, 200)
  assert.notEqual((await glyphs.json() as { kind?: string }).kind, 'symbols')
  const insights = await handleQpuFetch(new Request(`https://${QPU_HOST}/insights`))
  assert.equal(insights.status, 200)
  assert.notEqual((await insights.json() as { kind?: string }).kind, 'symbols')
  const mcp = await qpuMcpCall('qpu_symbols', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'symbols')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_sigils', {}) as { product: string }
  assert.equal(named.product, 'Unreal symbols')
})

test('chrome does not let /symbols steal /icons or /insights', () => {
  assert.equal('/icons'.startsWith('/symbols'), false)
  assert.equal('/insights'.startsWith('/symbols'), false)
  assert.equal(qpuSidebarOf('/symbols')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/icons')[0]!.items.length, VE_FACES)
})
