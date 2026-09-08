import { test } from 'node:test'
import assert from 'node:assert/strict'
import { QPU_HOST, VE_FACES } from './hologram.js'
import { QPU_LIVE_MS } from './live.js'
import { qpuUnrealRealizeHolds, qpuUnrealRealizeOf } from './realize.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal is real as soon as holds; full movie walk is fourteen ticks', () => {
  const r = qpuUnrealRealizeOf(4)
  assert.equal(r.real, true)
  assert.equal(r.holds, true)
  assert.equal(r.product, 'Unreal QPU Engine')
  assert.equal(r.seat, 'empty')
  assert.equal(r.movie.tickMs, QPU_LIVE_MS)
  assert.equal(r.movie.tickMs, 1000)
  assert.equal(r.movie.faces, VE_FACES)
  assert.equal(r.movie.firstFaceMs, 0)
  assert.equal(r.movie.fullWalkMs, 14_000)
  assert.equal(r.plugins[0]!.name, 'Rendering')
  assert.equal(r.plugins[0]!.atMs, 0)
  assert.equal(r.plugins[13]!.atMs, 13_000)
  assert.ok(r.constructor.medianUs >= 0)
  assert.ok(r.constructor.maxUs >= r.constructor.medianUs)
  assert.equal(qpuUnrealRealizeHolds(r), true)
  assert.equal(new URL(r.href).hostname, QPU_HOST)
})

test('GET /realize and MCP qpu_realize return the occupancy clock', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/realize`))
  assert.equal(res.status, 200)
  const body = await res.json() as { real: boolean; movie: { fullWalkMs: number }; constructor: { medianUs: number } }
  assert.equal(body.real, true)
  assert.equal(body.movie.fullWalkMs, 14_000)
  assert.ok(body.constructor.medianUs >= 0)
  const mcp = await qpuMcpCall('qpu_realize', { rounds: 2 }) as { real: boolean; plugins: { name: string }[] }
  assert.equal(mcp.real, true)
  assert.equal(mcp.plugins.length, VE_FACES)
})
