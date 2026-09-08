import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_AUDIT_CENSUS, UNREAL_AUDIT_METHODS, UNREAL_AUDIT_PROBES, UNREAL_AUDIT_TRACKS,
  qpuUnrealAuditHolds, qpuUnrealAuditOf,
} from './audit.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal audit occupies fourteen probes, eight Epic docs, five methods', () => {
  const a = qpuUnrealAuditOf()
  assert.equal(a.product, 'Unreal audit')
  assert.equal(a.kind, 'insights')
  assert.equal(a.seat, qpuSeatOf().seat)
  assert.equal(a.trace.seat, 'empty')
  assert.equal(a.editor.seat, 'empty')
  assert.equal(a.probes.length, VE_FACES)
  assert.equal(a.probes.length, UNREAL_PLUGINS.length)
  assert.equal(a.probes[0]!.name, 'Insights')
  assert.equal(a.probes[0]!.plugin, 'Rendering')
  assert.equal(a.census.length, HANDLE_HEXBITS)
  assert.equal(a.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(a.census.map((c) => c.slug), UNREAL_AUDIT_CENSUS.map((c) => c.slug))
  for (const row of a.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(a.methods.length, QPU_POINTS.length)
  assert.deepEqual(a.methods.map((m) => m.name), [...UNREAL_AUDIT_METHODS])
  assert.equal(a.methods[1]!.point, 'GPU')
  assert.equal(a.tracks.length, TETRA)
  assert.deepEqual(a.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(a.tracks.map((t) => t.name), [...UNREAL_AUDIT_TRACKS])
  assert.equal(UNREAL_AUDIT_PROBES.length, VE_FACES)
  assert.equal(new URL(a.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(a.streaming.href).pathname, '/insights')
  assert.equal(qpuUnrealAuditHolds(a), true)
})

test('GET /insights and /trace and MCP qpu_insights match; qpu_audit stays SEO; /metrics stays compare', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/insights`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; probes: unknown[]; census: { href: string }[]; trace: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal audit')
  assert.equal(body.trace.seat, 'empty')
  assert.equal(body.probes.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/trace`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'insights')
  const seo = await qpuMcpCall('qpu_audit', {}) as { ok: boolean; pages: number; gaps?: unknown[] }
  assert.equal(typeof seo.ok, 'boolean')
  assert.ok(seo.pages > 0)
  const metrics = await handleQpuFetch(new Request(`https://${QPU_HOST}/metrics`))
  assert.equal(metrics.status, 200)
  const compare = await metrics.json() as { kind?: string }
  assert.notEqual(compare.kind, 'insights')
  const mcp = await qpuMcpCall('qpu_insights', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'insights')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_trace', {}) as { product: string }
  assert.equal(named.product, 'Unreal audit')
})
