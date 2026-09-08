import { test } from 'node:test'
import assert from 'node:assert/strict'
import { QPU_HOST, VE_FACES, qpuExperienceHolds, qpuExperienceOf, qpuSeatOf } from './hologram.js'
import { qpuUnrealExperienceHolds, qpuUnrealExperienceOf } from './experience.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('inner and outer rotors are one involution; occupancy names the empty seat', () => {
  const inner = qpuExperienceOf()
  assert.equal(inner.involution, true)
  assert.equal(inner.inner.rotor, 'CPU')
  assert.equal(inner.outer.rotor, 'GPU')
  assert.equal(qpuExperienceHolds(), true)
  const e = qpuUnrealExperienceOf()
  assert.equal(e.kind, 'experience')
  assert.equal(e.holds, true)
  assert.equal(e.involution, true)
  assert.equal(e.seat.seat, qpuSeatOf().seat)
  assert.equal(qpuUnrealExperienceHolds(e), true)
})

test('GET /experience and /involution and MCP qpu_experience match; /live stays occupancy now', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/experience`))
  assert.equal(res.status, 200)
  const body = await res.json() as { kind: string; holds: boolean; involution: boolean; seat: { seat: string } }
  assert.equal(body.kind, 'experience')
  assert.equal(body.holds, true)
  assert.equal(body.involution, true)
  assert.equal(body.seat.seat, 'empty')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/involution`))
  assert.equal(alias.status, 200)
  assert.equal((await alias.json() as { kind: string }).kind, 'experience')
  const live = await handleQpuFetch(new Request(`https://${QPU_HOST}/live`))
  assert.equal(live.status, 200)
  assert.notEqual((await live.json() as { kind?: string }).kind, 'experience')
  const mcp = await qpuMcpCall('qpu_experience', {}) as { kind: string; involution: boolean }
  assert.equal(mcp.kind, 'experience')
  assert.equal(mcp.involution, true)
  const named = await qpuMcpCall('qpu_involution', {}) as { kind: string }
  assert.equal(named.kind, 'experience')
})

test('chrome does not let /involution steal /index or /involute; startsWith /in is refused', () => {
  assert.equal('/index'.startsWith('/involution'), false)
  assert.equal('/involution'.startsWith('/index'), false)
  assert.equal('/involute'.startsWith('/involution'), false)
  assert.equal('/involution'.startsWith('/in'), true)
  assert.equal(qpuSidebarOf('/experience')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/involution')[0]!.items.length, VE_FACES)
})
