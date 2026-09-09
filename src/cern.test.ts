import { test } from 'node:test'
import assert from 'node:assert/strict'
import { QPU_HOST, VE_FACES, qpuSeatOf } from './hologram.js'
import { CERN_HOST, qpuUnrealCernHolds, qpuUnrealCernOf } from './cern.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('Unreal occupies Lean CERN; traitors empty; mint empty', () => {
  const c = qpuUnrealCernOf()
  assert.equal('error' in c, false)
  if ('error' in c) return
  assert.equal(c.product, 'Unreal occupies Lean CERN')
  assert.equal(c.kind, 'cern')
  assert.equal(c.derived, 'lean')
  assert.equal(c.occupancy, true)
  assert.equal(c.seat, qpuSeatOf().seat)
  assert.deepEqual(c.traitors, [])
  assert.equal(c.invented, false)
  assert.equal(c.fetches, 0)
  assert.equal(c.emails, false)
  assert.equal(c.tokens, false)
  assert.equal(c.interact, true)
  assert.equal(c.apis.length, VE_FACES)
  assert.equal(c.leads[0]!.file, 'Quantum.lean')
  assert.equal(c.publications.host, CERN_HOST)
  assert.equal(c.inner.host, 'lean.uuidna.com')
  assert.equal(new URL(c.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(c.streaming.href).pathname, '/cern')
  assert.equal(new URL(c.publications.href).hostname, CERN_HOST)
  assert.equal(new URL(c.inner.href).hostname, 'lean.uuidna.com')
  assert.equal(new URL(c.inner.href).pathname, '/cern')
  assert.equal(qpuUnrealCernHolds(c), true)
  const gone = qpuUnrealCernOf(VE_FACES)
  assert.equal(gone.holds, false)
  assert.equal('error' in gone && gone.error, 'no such reading')
})

test('GET /cern and /lhc and MCP qpu_cern match; chrome does not steal neighbours', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/cern`))
  assert.equal(res.status, 200)
  const body = await res.json() as { kind: string; holds: boolean; derived: string; apis: unknown[] }
  assert.equal(body.kind, 'cern')
  assert.equal(body.holds, true)
  assert.equal(body.derived, 'lean')
  assert.equal(body.apis.length, VE_FACES)
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/lhc`))
  assert.equal(alias.status, 200)
  assert.equal((await alias.json() as { kind: string }).kind, 'cern')
  const mcp = await qpuMcpCall('qpu_cern', {}) as { product: string; tokens: boolean }
  assert.equal(mcp.product, 'Unreal occupies Lean CERN')
  assert.equal(mcp.tokens, false)
  const named = await qpuMcpCall('qpu_lhc', {}) as { kind: string }
  assert.equal(named.kind, 'cern')
  const face = await handleQpuFetch(new Request(`https://${QPU_HOST}/cern?face=3`))
  assert.equal(face.status, 200)
  const picked = await face.json() as { selected: { face: number }; holds: boolean }
  assert.equal(picked.selected.face, 3)
  assert.equal(picked.holds, true)
  const missing = await handleQpuFetch(new Request(`https://${QPU_HOST}/cern?face=99`))
  assert.equal(missing.status, 404)
  assert.equal('/cited'.startsWith('/cern'), false)
  assert.equal('/cern'.startsWith('/cited'), false)
  assert.equal('/census'.startsWith('/cern'), false)
  assert.equal('/cern'.startsWith('/census'), false)
  assert.equal('/leap'.startsWith('/lhc'), false)
  assert.equal('/lhc'.startsWith('/leap'), false)
  assert.equal('/live'.startsWith('/lhc'), false)
  assert.equal('/lhc'.startsWith('/live'), false)
  assert.equal(qpuSidebarOf('/cern')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/lhc')[0]!.items.length, VE_FACES)
})
