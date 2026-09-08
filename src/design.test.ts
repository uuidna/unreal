import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_DESIGN_CENSUS, UNREAL_DESIGN_METHODS, UNREAL_DESIGN_TRACKS, UNREAL_DESIGN_WIDGETS,
  qpuUnrealDesignHolds, qpuUnrealDesignOf,
} from './design.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal design occupies fourteen widgets, eight Epic docs, five methods', () => {
  const d = qpuUnrealDesignOf()
  assert.equal(d.product, 'Unreal design')
  assert.equal(d.kind, 'design')
  assert.equal(d.seat, qpuSeatOf().seat)
  assert.equal(d.layout.seat, 'empty')
  assert.equal(d.editor.seat, 'empty')
  assert.equal(d.widgets.length, VE_FACES)
  assert.equal(d.widgets.length, UNREAL_PLUGINS.length)
  assert.equal(d.widgets[0]!.name, 'UMG')
  assert.equal(d.widgets[0]!.plugin, 'Rendering')
  assert.equal(d.census.length, HANDLE_HEXBITS)
  assert.equal(d.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(d.census.map((c) => c.slug), UNREAL_DESIGN_CENSUS.map((c) => c.slug))
  for (const row of d.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(d.methods.length, QPU_POINTS.length)
  assert.deepEqual(d.methods.map((m) => m.name), [...UNREAL_DESIGN_METHODS])
  assert.equal(d.methods[1]!.point, 'GPU')
  assert.equal(d.tracks.length, TETRA)
  assert.deepEqual(d.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(d.tracks.map((t) => t.name), [...UNREAL_DESIGN_TRACKS])
  assert.equal(UNREAL_DESIGN_WIDGETS.length, VE_FACES)
  assert.equal(new URL(d.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(d.streaming.href).pathname, '/design')
  assert.equal(qpuUnrealDesignHolds(d), true)
})

test('GET /design and /ui and MCP qpu_design match; /art stays lookdev', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/design`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; widgets: unknown[]; census: { href: string }[]; layout: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal design')
  assert.equal(body.layout.seat, 'empty')
  assert.equal(body.widgets.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/ui`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'design')
  const art = await handleQpuFetch(new Request(`https://${QPU_HOST}/art`))
  assert.equal(art.status, 200)
  const look = await art.json() as { kind: string }
  assert.equal(look.kind, 'art')
  const mcp = await qpuMcpCall('qpu_design', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'design')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_ui', {}) as { product: string }
  assert.equal(named.product, 'Unreal design')
})
