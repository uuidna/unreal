import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_INDUSTRIES, UNREAL_SCIENCE_DOMAINS, UNREAL_SCIENCE_LABS, UNREAL_SCIENCE_METHODS,
  qpuUnrealScienceHolds, qpuUnrealScienceOf,
} from './science.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal science domains occupy fourteen plugin faces, eight Epic industries, five methods', () => {
  const s = qpuUnrealScienceOf()
  assert.equal(s.product, 'Unreal science domains')
  assert.equal(s.kind, 'science')
  assert.equal(s.seat, qpuSeatOf().seat)
  assert.equal(s.editor.seat, 'empty')
  assert.equal(s.domains.length, VE_FACES)
  assert.equal(s.domains.length, UNREAL_PLUGINS.length)
  assert.equal(s.domains[0]!.name, 'Optics')
  assert.equal(s.domains[0]!.plugin, 'Rendering')
  assert.equal(s.industries.length, HANDLE_HEXBITS)
  assert.equal(s.industries.length, UNREAL_FILTERS.length)
  assert.deepEqual(s.industries.map((i) => i.slug), UNREAL_INDUSTRIES.map((i) => i.slug))
  for (const row of s.industries) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'www.unrealengine.com')
    assert.equal(u.pathname, `/uses/${row.slug}`)
  }
  assert.equal(s.methods.length, QPU_POINTS.length)
  assert.deepEqual(s.methods.map((m) => m.name), [...UNREAL_SCIENCE_METHODS])
  assert.equal(s.methods[1]!.point, 'GPU')
  assert.equal(s.labs.length, TETRA)
  assert.deepEqual(s.labs.map((l) => l.stream), [...UNREAL_STREAMS])
  assert.deepEqual(s.labs.map((l) => l.name), [...UNREAL_SCIENCE_LABS])
  assert.equal(UNREAL_SCIENCE_DOMAINS.length, VE_FACES)
  assert.equal(new URL(s.streaming.href).pathname, '/science')
  assert.equal(qpuUnrealScienceHolds(s), true)
})

test('GET /science and /domains and MCP qpu_science match', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/science`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; domains: unknown[]; industries: { href: string }[] }
  assert.equal(body.holds, true)
  assert.equal(body.domains.length, VE_FACES)
  assert.equal(new URL(body.industries[0]!.href).hostname, 'www.unrealengine.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/domains`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'science')
  const mcp = await qpuMcpCall('qpu_science', {}) as { kind: string; labs: unknown[] }
  assert.equal(mcp.kind, 'science')
  assert.equal(mcp.labs.length, TETRA)
  const named = await qpuMcpCall('qpu_domains', {}) as { product: string }
  assert.equal(named.product, 'Unreal science domains')
})
