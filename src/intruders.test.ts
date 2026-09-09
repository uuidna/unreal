import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HEXBIT_STATES, QPU_HOST, VE_FACES, qpuHexAdmitOf, qpuPageFoldOf, qpuPageScanOf, qpuSeatOf } from './hologram.js'
import { qpuUnrealIntrudersHolds, qpuUnrealIntrudersOf } from './intruders.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('hexbit page admits sixteen folded bytes; off-page nibble is an intruder', () => {
  assert.equal(qpuHexAdmitOf(0), true)
  assert.equal(qpuHexAdmitOf(HEXBIT_STATES - 1), true)
  assert.equal(qpuHexAdmitOf(HEXBIT_STATES), false)
  assert.equal(qpuPageFoldOf(0), true)
  assert.equal(qpuPageFoldOf(HEXBIT_STATES + 1), true)
  assert.equal(qpuPageFoldOf(1), false)
  const scan = qpuPageScanOf()
  assert.equal(scan.admitted, HEXBIT_STATES)
  assert.equal(scan.span, HEXBIT_STATES * HEXBIT_STATES)
  assert.equal(scan.foreign, scan.span - HEXBIT_STATES)
  assert.equal(scan.modulus, HEXBIT_STATES + 1)
  assert.equal(scan.holds, true)
})

test('Unreal intruders scan the page and occupancy traitors; clean when none named', () => {
  const i = qpuUnrealIntrudersOf()
  assert.equal(i.product, 'Unreal intruders')
  assert.equal(i.kind, 'intruders')
  assert.equal(i.seat, qpuSeatOf().seat)
  assert.equal(i.clean, true)
  assert.equal(i.forming, false)
  assert.equal(i.person, false)
  assert.deepEqual(i.named, [])
  assert.equal(i.page.admitted, HEXBIT_STATES)
  assert.equal(new URL(i.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(i.streaming.href).pathname, '/intruders')
  assert.equal(qpuUnrealIntrudersHolds(i), true)
})

test('GET /intruders and /guard and MCP qpu_intruders match; chrome does not steal neighbours', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/intruders`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; kind: string; clean: boolean; named: unknown[] }
  assert.equal(body.holds, true)
  assert.equal(body.kind, 'intruders')
  assert.equal(body.clean, true)
  assert.equal(body.named.length, 0)
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/guard`))
  assert.equal(alias.status, 200)
  assert.equal((await alias.json() as { kind: string }).kind, 'intruders')
  const mcp = await qpuMcpCall('qpu_intruders', {}) as { kind: string; person: boolean }
  assert.equal(mcp.kind, 'intruders')
  assert.equal(mcp.person, false)
  const named = await qpuMcpCall('qpu_guard', {}) as { product: string }
  assert.equal(named.product, 'Unreal intruders')
  assert.equal('/intelligence'.startsWith('/intruders'), false)
  assert.equal('/intruders'.startsWith('/intelligence'), false)
  assert.equal('/involution'.startsWith('/intruders'), false)
  assert.equal('/gateways'.startsWith('/guard'), false)
  assert.equal('/guard'.startsWith('/gateways'), false)
  assert.equal(qpuSidebarOf('/intruders')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/guard')[0]!.items.length, VE_FACES)
})
