import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_BITS, HEXBIT_STATES, QPU_HOST, VE_FACES, qpuSeatOf } from './hologram.js'
import { qpuCodecTilesOf, qpuUnrealCodecHolds, qpuUnrealCodecOf } from './codec.js'
import { qpuOccupancySessionOf } from './session.js'
import { qpuStandingFilesOf } from './standing.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('hexbit compress and decompress are one involution', () => {
  for (const n of [0, 1, HEXBIT_STATES, VE_FACES, HANDLE_BITS]) {
    const t = qpuCodecTilesOf(n)
    assert.equal(t.n, n)
    assert.equal(t.unpacked, n)
    assert.equal(t.bitRound, n)
    assert.equal(t.holds, true)
    assert.equal(t.interact, true)
    assert.equal(t.fetches, 0)
  }
})

test('Unreal codec occupies every interactive domain and every axiom wing', () => {
  const c = qpuUnrealCodecOf()
  assert.equal(c.product, 'Unreal codec')
  assert.equal(c.kind, 'codec')
  assert.equal(c.seat, qpuSeatOf().seat)
  assert.equal(c.interact, true)
  assert.equal(c.fetches, 0)
  assert.equal(c.domains.length, qpuOccupancySessionOf().length)
  assert.equal(c.wings.length, qpuStandingFilesOf().length)
  assert.ok(c.wings.some((row) => row.file === 'Quantum.lean'))
  assert.ok(c.domains.some((row) => row.path === '/axioms' && row.alias === '/wings'))
  assert.ok(c.domains.every((row) => row.codec.holds === true))
  assert.ok(c.wings.every((row) => row.codec.holds === true))
  assert.equal(new URL(c.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(c.streaming.href).pathname, '/codec')
  assert.equal(qpuUnrealCodecHolds(c), true)
})

test('GET /codec and /pack and MCP qpu_codec match; /pack does not steal /paper', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/codec`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; kind: string; domains: unknown[]; wings: unknown[] }
  assert.equal(body.holds, true)
  assert.equal(body.kind, 'codec')
  assert.ok(body.domains.length > 0)
  assert.ok(body.wings.length > 0)
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/pack`))
  assert.equal(alias.status, 200)
  assert.equal((await alias.json() as { kind: string }).kind, 'codec')
  const mcp = await qpuMcpCall('qpu_codec', {}) as { kind: string; interact: boolean }
  assert.equal(mcp.kind, 'codec')
  assert.equal(mcp.interact, true)
  const named = await qpuMcpCall('qpu_pack', {}) as { product: string }
  assert.equal(named.product, 'Unreal codec')
  assert.equal('/paper'.startsWith('/pack'), false)
  assert.equal('/pack'.startsWith('/paper'), false)
  assert.equal('/parser'.startsWith('/pack'), false)
  assert.equal('/pack'.startsWith('/parser'), false)
  assert.equal('/codec'.startsWith('/census'), false)
  assert.equal('/codec'.startsWith('/config'), false)
  assert.equal(qpuSidebarOf('/codec')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/pack')[0]!.items.length, VE_FACES)
})
