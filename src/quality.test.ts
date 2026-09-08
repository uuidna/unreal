import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_QUALITY_CENSUS, UNREAL_QUALITY_GRADES, UNREAL_QUALITY_METHODS, UNREAL_QUALITY_TRACKS,
  qpuUnrealQualityHolds, qpuUnrealQualityOf,
} from './quality.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal quality occupies fourteen grades, eight Epic docs, five methods', () => {
  const q = qpuUnrealQualityOf()
  assert.equal(q.product, 'Unreal quality')
  assert.equal(q.kind, 'quality')
  assert.equal(q.seat, qpuSeatOf().seat)
  assert.equal(q.preset.seat, 'empty')
  assert.equal(q.editor.seat, 'empty')
  assert.equal(q.grades.length, VE_FACES)
  assert.equal(q.grades.length, UNREAL_PLUGINS.length)
  assert.equal(q.grades[0]!.name, 'Scalability')
  assert.equal(q.grades[0]!.plugin, 'Rendering')
  assert.equal(q.census.length, HANDLE_HEXBITS)
  assert.equal(q.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(q.census.map((c) => c.slug), UNREAL_QUALITY_CENSUS.map((c) => c.slug))
  for (const row of q.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(q.methods.length, QPU_POINTS.length)
  assert.deepEqual(q.methods.map((m) => m.name), [...UNREAL_QUALITY_METHODS])
  assert.equal(q.methods[1]!.point, 'GPU')
  assert.equal(q.tracks.length, TETRA)
  assert.deepEqual(q.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(q.tracks.map((t) => t.name), [...UNREAL_QUALITY_TRACKS])
  assert.equal(UNREAL_QUALITY_GRADES.length, VE_FACES)
  assert.equal(new URL(q.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(q.streaming.href).pathname, '/quality')
  assert.equal(qpuUnrealQualityHolds(q), true)
})

test('GET /quality and /presets and MCP qpu_quality match; /scale stays serverless', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/quality`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; grades: unknown[]; census: { href: string }[]; preset: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal quality')
  assert.equal(body.preset.seat, 'empty')
  assert.equal(body.grades.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/presets`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'quality')
  const scale = await handleQpuFetch(new Request(`https://${QPU_HOST}/scale`))
  assert.equal(scale.status, 200)
  const serverless = await scale.json() as { name?: string; kind?: string }
  assert.notEqual(serverless.kind, 'quality')
  const mcp = await qpuMcpCall('qpu_quality', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'quality')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_presets', {}) as { product: string }
  assert.equal(named.product, 'Unreal quality')
})
