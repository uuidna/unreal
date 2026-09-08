import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_ANALYZE_CENSUS, UNREAL_ANALYZE_HOST, UNREAL_ANALYZE_METHODS, UNREAL_ANALYZE_PROBES, UNREAL_ANALYZE_TRACKS,
  qpuUnrealAnalyzeHolds, qpuUnrealAnalyzeOf,
} from './analyze.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal analyze occupies fourteen probes, eight analyze.uuidna.com tiles, five methods', () => {
  const a = qpuUnrealAnalyzeOf()
  assert.equal(a.product, 'Unreal analyze')
  assert.equal(a.kind, 'analyze')
  assert.equal(a.seat, qpuSeatOf().seat)
  assert.equal(a.probe.seat, 'empty')
  assert.equal(a.probe.host, UNREAL_ANALYZE_HOST)
  assert.equal(a.probe.host, 'analyze.uuidna.com')
  assert.equal(a.editor.seat, 'empty')
  assert.equal(a.probes.length, VE_FACES)
  assert.equal(a.probes.length, UNREAL_PLUGINS.length)
  assert.equal(a.probes[0]!.name, 'Analyze')
  assert.equal(a.probes[0]!.plugin, 'Rendering')
  assert.equal(a.census.length, HANDLE_HEXBITS)
  assert.equal(a.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(a.census.map((row) => row.slug), UNREAL_ANALYZE_CENSUS.map((row) => row.slug))
  for (const row of a.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'analyze.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(a.methods.length, QPU_POINTS.length)
  assert.deepEqual(a.methods.map((m) => m.name), [...UNREAL_ANALYZE_METHODS])
  assert.equal(a.methods[1]!.point, 'GPU')
  assert.equal(a.tracks.length, TETRA)
  assert.deepEqual(a.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(a.tracks.map((t) => t.name), [...UNREAL_ANALYZE_TRACKS])
  assert.equal(UNREAL_ANALYZE_PROBES.length, VE_FACES)
  assert.equal(new URL(a.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(a.streaming.href).pathname, '/analyze')
  assert.equal(qpuUnrealAnalyzeHolds(a), true)
})

test('GET /analyze and /probe and MCP qpu_analyze match; /insights /audit /metrics stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/analyze`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; probes: unknown[]; census: { href: string }[]; probe: { seat: string; host: string }; kind: string }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal analyze')
  assert.equal(body.kind, 'analyze')
  assert.equal(body.probe.seat, 'empty')
  assert.equal(body.probe.host, 'analyze.uuidna.com')
  assert.equal(body.probes.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'analyze.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/probe`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'analyze')
  const insights = await handleQpuFetch(new Request(`https://${QPU_HOST}/insights`))
  assert.equal(insights.status, 200)
  assert.notEqual((await insights.json() as { kind?: string }).kind, 'analyze')
  const audit = await handleQpuFetch(new Request(`https://${QPU_HOST}/audit`))
  assert.equal(audit.status, 200)
  assert.notEqual((await audit.json() as { kind?: string }).kind, 'analyze')
  const metrics = await handleQpuFetch(new Request(`https://${QPU_HOST}/metrics`))
  assert.equal(metrics.status, 200)
  assert.notEqual((await metrics.json() as { kind?: string }).kind, 'analyze')
  const mcp = await qpuMcpCall('qpu_analyze', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'analyze')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_probe', {}) as { product: string }
  assert.equal(named.product, 'Unreal analyze')
})
