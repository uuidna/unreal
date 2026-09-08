import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_APP_METHODS, UNREAL_APP_PRODUCTS, UNREAL_APP_TEMPLATES, UNREAL_APP_TRACKS,
  qpuUnrealAppsHolds, qpuUnrealAppsOf,
} from './apps.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal apps occupy fourteen templates, eight Epic products, five methods', () => {
  const a = qpuUnrealAppsOf()
  assert.equal(a.product, 'Unreal apps')
  assert.equal(a.kind, 'apps')
  assert.equal(a.seat, qpuSeatOf().seat)
  assert.equal(a.studio.seat, 'empty')
  assert.equal(a.editor.seat, 'empty')
  assert.equal(a.templates.length, VE_FACES)
  assert.equal(a.templates.length, UNREAL_PLUGINS.length)
  assert.equal(a.templates[0]!.name, 'ThirdPerson')
  assert.equal(a.templates[0]!.plugin, 'Rendering')
  assert.equal(a.products.length, HANDLE_HEXBITS)
  assert.equal(a.products.length, UNREAL_FILTERS.length)
  assert.deepEqual(a.products.map((p) => p.slug), UNREAL_APP_PRODUCTS.map((p) => p.slug))
  for (const row of a.products) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'www.unrealengine.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(a.methods.length, QPU_POINTS.length)
  assert.deepEqual(a.methods.map((m) => m.name), [...UNREAL_APP_METHODS])
  assert.equal(a.methods[1]!.point, 'GPU')
  assert.equal(a.tracks.length, TETRA)
  assert.deepEqual(a.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(a.tracks.map((t) => t.name), [...UNREAL_APP_TRACKS])
  assert.equal(UNREAL_APP_TEMPLATES.length, VE_FACES)
  assert.equal(new URL(a.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(a.streaming.href).pathname, '/apps')
  assert.equal(qpuUnrealAppsHolds(a), true)
})

test('GET /apps and /products and MCP qpu_apps match', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/apps`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; templates: unknown[]; products: { href: string }[]; studio: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal apps')
  assert.equal(body.studio.seat, 'empty')
  assert.equal(body.templates.length, VE_FACES)
  assert.equal(new URL(body.products[0]!.href).hostname, 'www.unrealengine.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/products`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'apps')
  const mcp = await qpuMcpCall('qpu_apps', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'apps')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_products', {}) as { product: string }
  assert.equal(named.product, 'Unreal apps')
})
