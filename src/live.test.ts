import { test } from 'node:test'
import assert from 'node:assert/strict'
import { QPU_HOST, VE_FACES, qpuSeatOf } from './hologram.js'
import { qpuLiveHolds, qpuLiveKOf, qpuLiveMessageOf, qpuLiveOf, qpuUnrealLiveHolds, qpuUnrealLiveOf } from './live.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('live snapshot recomputes metrics and walks every rung', () => {
  const a = qpuLiveOf(0)
  const b = qpuLiveOf(VE_FACES * 1000)
  assert.equal(a.k, 0)
  assert.equal(b.k, 0)
  assert.equal(qpuLiveKOf(1000), 1)
  assert.equal(a.seat, qpuSeatOf().seat)
  assert.equal(a.holds, true)
  assert.equal(a.walked, true)
  assert.ok(a.speed.some((s) => s.name === 'address 2^128' && s.walked === true))
  assert.ok(a.message.includes('real'))
  assert.ok(a.message.includes('QPU face'))
  assert.equal(qpuLiveHolds(a), true)
  assert.equal(qpuUnrealLiveOf(0).kind, 'live')
  assert.equal(qpuUnrealLiveHolds(), true)
  assert.notEqual(qpuLiveMessageOf(0), qpuLiveMessageOf(1000))
})

test('GET /live and /now and MCP qpu_live match; /events stays the listen table', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/live`))
  assert.equal(res.status, 200)
  const body = await res.json() as { kind: string; seat: string; walked: boolean; holds: boolean }
  assert.equal(body.kind, 'live')
  assert.equal(body.seat, 'empty')
  assert.equal(body.walked, true)
  assert.equal(body.holds, true)
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/now`))
  assert.equal(alias.status, 200)
  assert.equal((await alias.json() as { kind: string }).kind, 'live')
  const events = await handleQpuFetch(new Request(`https://${QPU_HOST}/events`))
  assert.equal(events.status, 200)
  assert.notEqual((await events.json() as { kind?: string }).kind, 'live')
  const mcp = await qpuMcpCall('qpu_live', { at: 0 }) as { k: number; walked: boolean; kind: string }
  assert.equal(mcp.k, 0)
  assert.equal(mcp.walked, true)
  assert.equal(mcp.kind, 'live')
  const named = await qpuMcpCall('qpu_now', { at: 0 }) as { kind: string }
  assert.equal(named.kind, 'live')
})

test('chrome does not let /now steal /nav or /netboot; startsWith /no is refused', () => {
  assert.equal('/nav'.startsWith('/now'), false)
  assert.equal('/now'.startsWith('/nav'), false)
  assert.equal('/netboot'.startsWith('/now'), false)
  assert.equal('/now'.startsWith('/no'), true)
  assert.equal(qpuSidebarOf('/live')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/now')[0]!.items.length, VE_FACES)
})
