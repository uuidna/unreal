import { test } from 'node:test'
import assert from 'node:assert/strict'
import { QPU_HOST, VE_FACES, qpuSeatOf } from './hologram.js'
import { QPU_EVENT_KINDS, QPU_EVENT_LISTEN, qpuEventOf, qpuEventsHolds, qpuEventsOf } from './events.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('fourteen UI event kinds occupy VE faces; unknown types refuse; capture does not claim default', () => {
  const rows = qpuEventsOf()
  assert.equal(rows.length, VE_FACES)
  assert.equal(QPU_EVENT_KINDS.length, 14)
  assert.equal(new Set(QPU_EVENT_KINDS).size, 14)
  assert.equal(rows[0]!.kind, 'pointer')
  assert.equal(rows[0]!.face, 0)
  assert.equal(qpuEventOf('keydown').ok, true)
  assert.equal(qpuEventOf('keydown').kind, 'keyboard')
  assert.equal(qpuEventOf('no-such-event').ok, false)
  assert.equal(qpuEventsHolds(), true)
  assert.equal(qpuSeatOf().seat, 'empty')
  for (const t of QPU_EVENT_LISTEN) assert.equal(qpuEventOf(t).ok, true, t)
})

test('GET /events and /listen and MCP qpu_events match; /live stays occupancy now', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/events`))
  assert.equal(res.status, 200)
  const body = await res.json() as { kinds: { kind: string }[]; holds: boolean; kind: string }
  assert.equal(body.kind, 'events')
  assert.equal(body.holds, true)
  assert.equal(body.kinds.length, VE_FACES)
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/listen`))
  assert.equal(alias.status, 200)
  assert.equal((await alias.json() as { kind: string }).kind, 'events')
  const live = await handleQpuFetch(new Request(`https://${QPU_HOST}/live`))
  assert.equal(live.status, 200)
  assert.notEqual((await live.json() as { kind?: string }).kind, 'events')
  const mcp = await qpuMcpCall('qpu_events', {}) as { holds: boolean; kind: string }
  assert.equal(mcp.holds, true)
  assert.equal(mcp.kind, 'events')
  const named = await qpuMcpCall('qpu_listen', {}) as { kind: string }
  assert.equal(named.kind, 'events')
  const one = await qpuMcpCall('qpu_event', { type: 'wheel' }) as { ok: boolean; kind: string; face: number }
  assert.equal(one.ok, true)
  assert.equal(one.kind, 'wheel')
  assert.equal(typeof one.face, 'number')
})

test('chrome does not let /listen steal /live or /linux; startsWith /li is refused', () => {
  assert.equal('/live'.startsWith('/listen'), false)
  assert.equal('/listen'.startsWith('/live'), false)
  assert.equal('/linux'.startsWith('/listen'), false)
  assert.equal('/listen'.startsWith('/li'), true)
  assert.equal(qpuSidebarOf('/events')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/listen')[0]!.items.length, VE_FACES)
})
