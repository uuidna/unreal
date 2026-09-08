import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_ICON_CENSUS, UNREAL_ICON_MARKS, UNREAL_ICON_METHODS, UNREAL_ICON_TRACKS,
  qpuUnrealIconsHolds, qpuUnrealIconsOf,
} from './icons.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal icons occupy fourteen marks, eight Epic docs, five methods', () => {
  const i = qpuUnrealIconsOf()
  assert.equal(i.product, 'Unreal icons')
  assert.equal(i.kind, 'icons')
  assert.equal(i.seat, qpuSeatOf().seat)
  assert.equal(i.icon.seat, 'empty')
  assert.equal(i.editor.seat, 'empty')
  assert.equal(i.marks.length, VE_FACES)
  assert.equal(i.marks.length, UNREAL_PLUGINS.length)
  assert.equal(i.marks[0]!.name, 'Icon')
  assert.equal(i.marks[0]!.plugin, 'Rendering')
  assert.equal(i.census.length, HANDLE_HEXBITS)
  assert.equal(i.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(i.census.map((row) => row.slug), UNREAL_ICON_CENSUS.map((row) => row.slug))
  for (const row of i.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(i.methods.length, QPU_POINTS.length)
  assert.deepEqual(i.methods.map((m) => m.name), [...UNREAL_ICON_METHODS])
  assert.equal(i.methods[1]!.point, 'GPU')
  assert.equal(i.tracks.length, TETRA)
  assert.deepEqual(i.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(i.tracks.map((t) => t.name), [...UNREAL_ICON_TRACKS])
  assert.equal(UNREAL_ICON_MARKS.length, VE_FACES)
  assert.equal(new URL(i.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(i.streaming.href).pathname, '/icons')
  assert.equal(qpuUnrealIconsHolds(i), true)
})

test('GET /icons and /glyphs and MCP qpu_icons match; /art /design /card stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/icons`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; marks: unknown[]; census: { href: string }[]; icon: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal icons')
  assert.equal(body.icon.seat, 'empty')
  assert.equal(body.marks.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/glyphs`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'icons')
  const art = await handleQpuFetch(new Request(`https://${QPU_HOST}/art`))
  assert.equal(art.status, 200)
  assert.notEqual((await art.json() as { kind?: string }).kind, 'icons')
  const design = await handleQpuFetch(new Request(`https://${QPU_HOST}/design`))
  assert.equal(design.status, 200)
  assert.notEqual((await design.json() as { kind?: string }).kind, 'icons')
  const card = await handleQpuFetch(new Request(`https://${QPU_HOST}/card`))
  assert.equal(card.status, 200)
  assert.notEqual((await card.json() as { kind?: string }).kind, 'icons')
  const mcp = await qpuMcpCall('qpu_icons', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'icons')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_glyphs', {}) as { product: string }
  assert.equal(named.product, 'Unreal icons')
})
