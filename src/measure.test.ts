import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_MEASURE_CENSUS, UNREAL_MEASURE_GAUGES, UNREAL_MEASURE_HOST, UNREAL_MEASURE_METHODS, UNREAL_MEASURE_TRACKS,
  qpuUnrealMeasureHolds, qpuUnrealMeasureOf,
} from './measure.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('Unreal measure occupies fourteen gauges, eight measure.uuidna.com tiles, five methods', () => {
  const m = qpuUnrealMeasureOf()
  assert.equal(m.product, 'Unreal measure')
  assert.equal(m.kind, 'measure')
  assert.equal(m.seat, qpuSeatOf().seat)
  assert.equal(m.gauge.seat, 'empty')
  assert.equal(m.gauge.host, UNREAL_MEASURE_HOST)
  assert.equal(m.gauge.host, 'measure.uuidna.com')
  assert.equal(m.editor.seat, 'empty')
  assert.equal(m.gauges.length, VE_FACES)
  assert.equal(m.gauges.length, UNREAL_PLUGINS.length)
  assert.equal(m.gauges[0]!.name, 'Measure')
  assert.equal(m.gauges[0]!.plugin, 'Rendering')
  assert.equal(m.census.length, HANDLE_HEXBITS)
  assert.equal(m.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(m.census.map((row) => row.slug), UNREAL_MEASURE_CENSUS.map((row) => row.slug))
  for (const row of m.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'measure.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(m.methods.length, QPU_POINTS.length)
  assert.deepEqual(m.methods.map((row) => row.name), [...UNREAL_MEASURE_METHODS])
  assert.equal(m.methods[1]!.point, 'GPU')
  assert.equal(m.tracks.length, TETRA)
  assert.deepEqual(m.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(m.tracks.map((t) => t.name), [...UNREAL_MEASURE_TRACKS])
  assert.equal(UNREAL_MEASURE_GAUGES.length, VE_FACES)
  assert.equal(new URL(m.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(m.streaming.href).pathname, '/measure')
  assert.equal(qpuUnrealMeasureHolds(m), true)
})

test('GET /measure and /gauge and MCP qpu_measure match; /metrics /perf /analyze stay theirs', async () => {
  assert.equal('/metrics'.startsWith('/meter'), true)
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/measure`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; gauges: unknown[]; census: { href: string }[]; gauge: { seat: string; host: string }; kind: string }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal measure')
  assert.equal(body.kind, 'measure')
  assert.equal(body.gauge.seat, 'empty')
  assert.equal(body.gauge.host, 'measure.uuidna.com')
  assert.equal(body.gauges.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'measure.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/gauge`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'measure')
  const metrics = await handleQpuFetch(new Request(`https://${QPU_HOST}/metrics`))
  assert.equal(metrics.status, 200)
  assert.notEqual((await metrics.json() as { kind?: string }).kind, 'measure')
  const perf = await handleQpuFetch(new Request(`https://${QPU_HOST}/perf`))
  assert.equal(perf.status, 200)
  assert.notEqual((await perf.json() as { kind?: string }).kind, 'measure')
  const analyze = await handleQpuFetch(new Request(`https://${QPU_HOST}/analyze`))
  assert.equal(analyze.status, 200)
  assert.notEqual((await analyze.json() as { kind?: string }).kind, 'measure')
  const mcp = await qpuMcpCall('qpu_measure', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'measure')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_gauge', {}) as { product: string }
  assert.equal(named.product, 'Unreal measure')
})

test('chrome does not let /meter steal /metrics', () => {
  assert.equal('/metrics'.startsWith('/meter'), true)
  assert.equal(qpuSidebarOf('/measure')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/gauge')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/metrics')[0]!.items.length, VE_FACES)
})
