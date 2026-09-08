import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_MATH_CENSUS, UNREAL_MATH_METHODS, UNREAL_MATH_TRACKS, UNREAL_MATH_TYPES,
  qpuUnrealMathHolds, qpuUnrealMathOf,
} from './math.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal math occupies fourteen types, eight Epic docs, five methods', () => {
  const m = qpuUnrealMathOf()
  assert.equal(m.product, 'Unreal math')
  assert.equal(m.kind, 'math')
  assert.equal(m.seat, qpuSeatOf().seat)
  assert.equal(m.scalar.seat, 'empty')
  assert.equal(m.editor.seat, 'empty')
  assert.equal(m.types.length, VE_FACES)
  assert.equal(m.types.length, UNREAL_PLUGINS.length)
  assert.equal(m.types[0]!.name, 'Vector')
  assert.equal(m.types[0]!.plugin, 'Rendering')
  assert.equal(m.census.length, HANDLE_HEXBITS)
  assert.equal(m.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(m.census.map((c) => c.slug), UNREAL_MATH_CENSUS.map((c) => c.slug))
  for (const row of m.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(m.methods.length, QPU_POINTS.length)
  assert.deepEqual(m.methods.map((row) => row.name), [...UNREAL_MATH_METHODS])
  assert.equal(m.methods[1]!.point, 'GPU')
  assert.equal(m.tracks.length, TETRA)
  assert.deepEqual(m.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(m.tracks.map((t) => t.name), [...UNREAL_MATH_TRACKS])
  assert.equal(UNREAL_MATH_TYPES.length, VE_FACES)
  assert.equal(new URL(m.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(m.streaming.href).pathname, '/math')
  assert.equal(qpuUnrealMathHolds(m), true)
})

test('GET /math and /vectors and MCP qpu_math match; /millennium and /theorems stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/math`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; types: unknown[]; census: { href: string }[]; scalar: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal math')
  assert.equal(body.scalar.seat, 'empty')
  assert.equal(body.types.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/vectors`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'math')
  const mill = await handleQpuFetch(new Request(`https://${QPU_HOST}/millennium`))
  assert.equal(mill.status, 200)
  const clay = await mill.json() as { kind: string }
  assert.equal(clay.kind, 'millennium')
  const th = await handleQpuFetch(new Request(`https://${QPU_HOST}/theorems`))
  assert.equal(th.status, 200)
  const cited = await th.json() as { kind: string }
  assert.equal(cited.kind, 'theorems')
  const mcp = await qpuMcpCall('qpu_math', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'math')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_vectors', {}) as { product: string }
  assert.equal(named.product, 'Unreal math')
})
