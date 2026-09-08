import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_LEDGER_CENSUS, UNREAL_LEDGER_FACES, UNREAL_LEDGER_HOST, UNREAL_LEDGER_METHODS, UNREAL_LEDGER_TRACKS,
  qpuUnrealLedgerHolds, qpuUnrealLedgerOf,
} from './ledger.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal named audit occupies fourteen faces, eight audit.uuidna.com tiles, five methods', () => {
  const l = qpuUnrealLedgerOf()
  assert.equal(l.product, 'Unreal named audit')
  assert.equal(l.kind, 'ledger')
  assert.equal(l.seat, qpuSeatOf().seat)
  assert.equal(l.ledger.seat, 'empty')
  assert.equal(l.ledger.host, UNREAL_LEDGER_HOST)
  assert.equal(l.ledger.host, 'audit.uuidna.com')
  assert.equal(l.editor.seat, 'empty')
  assert.equal(l.faces.length, VE_FACES)
  assert.equal(l.faces.length, UNREAL_PLUGINS.length)
  assert.equal(l.faces[0]!.name, 'Ledger')
  assert.equal(l.faces[0]!.plugin, 'Rendering')
  assert.equal(l.census.length, HANDLE_HEXBITS)
  assert.equal(l.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(l.census.map((row) => row.slug), UNREAL_LEDGER_CENSUS.map((row) => row.slug))
  for (const row of l.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'audit.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(l.methods.length, QPU_POINTS.length)
  assert.deepEqual(l.methods.map((m) => m.name), [...UNREAL_LEDGER_METHODS])
  assert.equal(l.methods[1]!.point, 'GPU')
  assert.equal(l.tracks.length, TETRA)
  assert.deepEqual(l.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(l.tracks.map((t) => t.name), [...UNREAL_LEDGER_TRACKS])
  assert.equal(UNREAL_LEDGER_FACES.length, VE_FACES)
  assert.equal(new URL(l.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(l.streaming.href).pathname, '/audit')
  assert.equal(qpuUnrealLedgerHolds(l), true)
})

test('GET /audit and /ledger and MCP qpu_ledger match; /insights qpu_audit /metrics stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/audit`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; faces: unknown[]; census: { href: string }[]; ledger: { seat: string; host: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal named audit')
  assert.equal(body.ledger.seat, 'empty')
  assert.equal(body.ledger.host, 'audit.uuidna.com')
  assert.equal(body.faces.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'audit.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/ledger`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'ledger')
  const insights = await handleQpuFetch(new Request(`https://${QPU_HOST}/insights`))
  assert.equal(insights.status, 200)
  const insightsBody = await insights.json() as { kind?: string; product?: string }
  assert.equal(insightsBody.kind, 'insights')
  assert.notEqual(insightsBody.kind, 'ledger')
  const metrics = await handleQpuFetch(new Request(`https://${QPU_HOST}/metrics`))
  assert.equal(metrics.status, 200)
  assert.notEqual((await metrics.json() as { kind?: string }).kind, 'ledger')
  const seo = await qpuMcpCall('qpu_audit', {}) as { ok?: boolean; kind?: string }
  assert.equal(seo.kind, undefined)
  assert.equal(seo.ok, true)
  const mcp = await qpuMcpCall('qpu_ledger', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'ledger')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_books', {}) as { product: string }
  assert.equal(named.product, 'Unreal named audit')
})
