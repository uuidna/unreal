import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HEXBIT_BITS, QPU_HOST, TRINITY, VE_FACES, qpuSeatOf } from './hologram.js'
import { qpuUnrealModelsHolds, qpuUnrealModelsOf, UNREAL_LIVE_APIS, UNREAL_MODEL_AXES, UNREAL_MODEL_KINDS } from './models.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('uuidna models compare only live API data; peers empty until live payloads', () => {
  const m = qpuUnrealModelsOf()
  assert.equal(m.kind, 'models')
  assert.equal(m.software, 'uuidna')
  assert.equal(m.source, 'live-api')
  assert.equal(m.invented, false)
  assert.equal(m.fetches, 0)
  assert.equal(m.when, 'never')
  assert.equal(m.hardware, 'any')
  assert.equal(m.binds, false)
  assert.equal(m.seat, qpuSeatOf().seat)
  assert.equal(m.axes.length, HEXBIT_BITS)
  assert.equal(m.kinds.length, TRINITY)
  assert.deepEqual(m.kinds, [...UNREAL_MODEL_KINDS])
  assert.deepEqual(m.axes, [...UNREAL_MODEL_AXES])
  assert.equal(m.intelligence.live, true)
  assert.equal(m.intelligence.holds, true)
  assert.equal(m.reasoning.live, true)
  assert.equal(m.reasoning.involute, true)
  assert.equal(m.autonomy.live, true)
  assert.equal(m.scale.live, true)
  assert.equal(m.chips.live, true)
  assert.equal(m.chips.binds, false)
  assert.equal(m.quantum.walked, false)
  assert.equal(m.quantum.occupancy, 404)
  assert.equal(new URL(m.quantum.href).hostname, 'qpu.uuidna.com')
  assert.equal(m.peers.ai.length, 0)
  assert.equal(m.peers.quantum.length, 0)
  assert.equal(m.peers.hardware.length, 0)
  assert.equal(m.apis.length, VE_FACES)
  assert.equal(UNREAL_LIVE_APIS.length, VE_FACES)
  assert.equal(new Set(m.apis.map((row) => row.href)).size, VE_FACES)
  assert.ok(m.apis.every((row) => row.live === true && row.fetches === 0 && new URL(row.href).hostname === QPU_HOST))
  assert.equal(new URL(m.streaming.href).pathname, '/models')
  assert.equal(qpuUnrealModelsHolds(m), true)
})

test('live peer payloads occupy comparison rows; invented scores stay absent', () => {
  const m = qpuUnrealModelsOf({
    ai: [{ kind: 'ai', href: 'https://openrouter.ai/api/v1/models', payload: { data: [{ id: 'live' }] } }],
    quantum: [{ kind: 'quantum', href: 'https://qpu.uuidna.com/quantum', payload: { kind: 'quantum' } }],
    hardware: [{ kind: 'hardware', href: 'https://hardware.uuidna.com/hardware', payload: { kind: 'hardware' } }],
  })
  assert.equal(m.invented, false)
  assert.equal(m.peers.ai.length, 1)
  assert.equal(m.peers.quantum.length, 1)
  assert.equal(m.peers.hardware.length, 1)
  assert.equal(m.peers.ai[0]!.href, 'https://openrouter.ai/api/v1/models')
  assert.deepEqual(m.peers.ai[0]!.payload, { data: [{ id: 'live' }] })
  assert.equal('intelligence' in (m.peers.ai[0] as object), false)
  assert.equal(qpuUnrealModelsHolds(m), true)
  const dropped = qpuUnrealModelsOf({
    ai: [{ kind: 'ai', href: 'http://openrouter.ai/api/v1/models', payload: { drop: true } }],
  })
  assert.equal(dropped.peers.ai.length, 0)
})

test('GET /models and /intelligence and MCP qpu_models match; chrome does not steal /metrics or /involution', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/models`))
  assert.equal(res.status, 200)
  const body = await res.json() as { kind: string; holds: boolean; source: string; invented: boolean; peers: { ai: unknown[] } }
  assert.equal(body.kind, 'models')
  assert.equal(body.holds, true)
  assert.equal(body.source, 'live-api')
  assert.equal(body.invented, false)
  assert.equal(body.peers.ai.length, 0)
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/intelligence`))
  assert.equal(alias.status, 200)
  assert.equal((await alias.json() as { kind: string }).kind, 'models')
  const mcp = await qpuMcpCall('qpu_models', {}) as { source: string; invented: boolean }
  assert.equal(mcp.source, 'live-api')
  assert.equal(mcp.invented, false)
  const named = await qpuMcpCall('qpu_intelligence', {}) as { kind: string }
  assert.equal(named.kind, 'models')
  const quantum = await handleQpuFetch(new Request(`https://${QPU_HOST}/quantum`))
  assert.equal(quantum.status, 404)
  assert.equal('/metrics'.startsWith('/models'), false)
  assert.equal('/models'.startsWith('/metrics'), false)
  assert.equal('/involution'.startsWith('/intelligence'), false)
  assert.equal('/intelligence'.startsWith('/involution'), false)
  assert.equal(qpuSidebarOf('/models')[0]!.items.length > 0, true)
})
