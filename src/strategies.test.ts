import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_STRATEGY_CENSUS, UNREAL_STRATEGY_METHODS, UNREAL_STRATEGY_PLANS, UNREAL_STRATEGY_TRACKS,
  qpuUnrealStrategiesHolds, qpuUnrealStrategiesOf,
} from './strategies.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal strategies occupy fourteen plans, eight Epic docs, five methods', () => {
  const s = qpuUnrealStrategiesOf()
  assert.equal(s.product, 'Unreal strategies')
  assert.equal(s.kind, 'strategies')
  assert.equal(s.seat, qpuSeatOf().seat)
  assert.equal(s.planner.seat, 'empty')
  assert.equal(s.editor.seat, 'empty')
  assert.equal(s.plans.length, VE_FACES)
  assert.equal(s.plans.length, UNREAL_PLUGINS.length)
  assert.equal(s.plans[0]!.name, 'BehaviorTree')
  assert.equal(s.plans[0]!.plugin, 'Rendering')
  assert.equal(s.census.length, HANDLE_HEXBITS)
  assert.equal(s.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(s.census.map((c) => c.slug), UNREAL_STRATEGY_CENSUS.map((c) => c.slug))
  for (const row of s.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(s.methods.length, QPU_POINTS.length)
  assert.deepEqual(s.methods.map((m) => m.name), [...UNREAL_STRATEGY_METHODS])
  assert.equal(s.methods[1]!.point, 'GPU')
  assert.equal(s.tracks.length, TETRA)
  assert.deepEqual(s.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(s.tracks.map((t) => t.name), [...UNREAL_STRATEGY_TRACKS])
  assert.equal(UNREAL_STRATEGY_PLANS.length, VE_FACES)
  assert.equal(new URL(s.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(s.streaming.href).pathname, '/strategies')
  assert.equal(qpuUnrealStrategiesHolds(s), true)
})

test('GET /strategies and /tactics and MCP qpu_strategies match; /battle stays GAS', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/strategies`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; plans: unknown[]; census: { href: string }[]; planner: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal strategies')
  assert.equal(body.planner.seat, 'empty')
  assert.equal(body.plans.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/tactics`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'strategies')
  const battle = await handleQpuFetch(new Request(`https://${QPU_HOST}/battle`))
  assert.equal(battle.status, 200)
  const gas = await battle.json() as { kind: string }
  assert.equal(gas.kind, 'battle')
  const mcp = await qpuMcpCall('qpu_strategies', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'strategies')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_tactics', {}) as { product: string }
  assert.equal(named.product, 'Unreal strategies')
})
