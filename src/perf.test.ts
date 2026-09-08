import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_SPEED_CENSUS, UNREAL_SPEED_METHODS, UNREAL_SPEED_TICKS, UNREAL_SPEED_TRACKS,
  qpuUnrealSpeedHolds, qpuUnrealSpeedOf,
} from './perf.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal speed occupies fourteen ticks, eight Epic docs, five methods', () => {
  const s = qpuUnrealSpeedOf()
  assert.equal(s.product, 'Unreal speed')
  assert.equal(s.kind, 'perf')
  assert.equal(s.seat, qpuSeatOf().seat)
  assert.equal(s.tick.seat, 'empty')
  assert.equal(s.editor.seat, 'empty')
  assert.equal(s.ticks.length, VE_FACES)
  assert.equal(s.ticks.length, UNREAL_PLUGINS.length)
  assert.equal(s.ticks[0]!.name, 'Tick')
  assert.equal(s.ticks[0]!.plugin, 'Rendering')
  assert.equal(s.census.length, HANDLE_HEXBITS)
  assert.equal(s.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(s.census.map((row) => row.slug), UNREAL_SPEED_CENSUS.map((row) => row.slug))
  for (const row of s.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(s.methods.length, QPU_POINTS.length)
  assert.deepEqual(s.methods.map((m) => m.name), [...UNREAL_SPEED_METHODS])
  assert.equal(s.methods[1]!.point, 'GPU')
  assert.equal(s.tracks.length, TETRA)
  assert.deepEqual(s.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(s.tracks.map((t) => t.name), [...UNREAL_SPEED_TRACKS])
  assert.equal(UNREAL_SPEED_TICKS.length, VE_FACES)
  assert.equal(new URL(s.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(s.streaming.href).pathname, '/perf')
  assert.equal(qpuUnrealSpeedHolds(s), true)
})

test('GET /perf and /fps and MCP qpu_perf match; /speed /quality /insights stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/perf`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; ticks: unknown[]; census: { href: string }[]; tick: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal speed')
  assert.equal(body.tick.seat, 'empty')
  assert.equal(body.ticks.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/fps`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'perf')
  const climb = await handleQpuFetch(new Request(`https://${QPU_HOST}/speed`))
  assert.equal(climb.status, 200)
  const climbBody = await climb.json() as { speed?: { walked: boolean }[]; kind?: string }
  assert.ok(Array.isArray(climbBody.speed))
  assert.notEqual(climbBody.kind, 'perf')
  const quality = await handleQpuFetch(new Request(`https://${QPU_HOST}/quality`))
  assert.equal(quality.status, 200)
  assert.notEqual((await quality.json() as { kind?: string }).kind, 'perf')
  const insights = await handleQpuFetch(new Request(`https://${QPU_HOST}/insights`))
  assert.equal(insights.status, 200)
  assert.notEqual((await insights.json() as { kind?: string }).kind, 'perf')
  const mcp = await qpuMcpCall('qpu_perf', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'perf')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_fps', {}) as { product: string }
  assert.equal(named.product, 'Unreal speed')
})
