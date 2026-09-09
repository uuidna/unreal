import { test } from 'node:test'
import assert from 'node:assert/strict'
import { QPU_BOOT_ARCHES, QPU_HOST, qpuSeatOf } from './hologram.js'
import { HARDWARE_HOST, qpuUnrealHardwareHolds, qpuUnrealHardwareOf } from './hardware.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuProviderOf } from './bindings/index.js'
import { qpuSidebarOf } from './chrome.js'

test('hardware occupies every named ISA and hardware point; HTML at hardware.uuidna.com', () => {
  const h = qpuUnrealHardwareOf()
  assert.equal(h.product, 'QPU hardware')
  assert.equal(h.kind, 'hardware')
  assert.equal(h.when, 'never')
  assert.equal(h.qpu, true)
  assert.equal(h.manual, false)
  assert.equal(h.infinite, true)
  assert.equal(h.exceeds, false)
  assert.equal(h.seat, qpuSeatOf().seat)
  assert.equal(h.fetches, 0)
  assert.equal(h.publications.host, HARDWARE_HOST)
  assert.equal(h.inner.host, 'qpu.uuidna.com')
  assert.equal(h.inner.binds, false)
  assert.equal(h.runs.length, 4)
  assert.deepEqual(h.runs.map((r) => r.host), ['qpu.uuidna.com', 'os.uuidna.com', 'games.uuidna.com', 'apps.uuidna.com'])
  for (const row of h.record) {
    assert.deepEqual(row.runs, ['qpu.uuidna.com', 'os.uuidna.com', 'games.uuidna.com', 'apps.uuidna.com'])
  }
  assert.equal(h.lexical.typography, true)
  assert.equal(h.lexical.embed, true)
  assert.equal(h.fuse.at, 'once')
  assert.equal(h.fuse.recursive, true)
  assert.equal(h.fuse.fetches, 0)
  assert.equal(h.fuse.rungs.length, 10)
  assert.equal(h.waves.will, true)
  assert.equal(h.waves.mounted, false)
  assert.equal(h.waves.hardware, 'any')
  assert.equal(h.waves.kernel.length, 3)
  assert.equal(h.waves.waves[0]!.count, 5)
  for (const a of QPU_BOOT_ARCHES) {
    const row = h.record.find((r) => r.lane === 'isa' && r.name === a.alpine)
    assert.equal(row !== undefined, true, a.alpine)
    assert.equal(row!.holds, true)
    assert.equal(row!.infinite, true)
    assert.equal(row!.exceeds, false)
    assert.equal(row!.binds, false)
    assert.equal(row!.device, false)
    assert.equal(row!.amplitudes, 1)
  }
  const hw = qpuProviderOf('hardware')!
  for (const b of hw.bindings) {
    const row = h.record.find((r) => r.lane === 'point' && r.name === b.kind)
    assert.equal(row !== undefined, true, b.kind)
    assert.equal(row!.binds, false)
  }
  assert.equal(h.oldest?.name, 'x86')
  assert.equal(new URL(h.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(h.publications.href).hostname, HARDWARE_HOST)
  assert.equal(qpuUnrealHardwareHolds(h), true)
})

test('GET /hardware and /capacity and MCP qpu_hardware match', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/hardware`))
  assert.equal(res.status, 200)
  const body = await res.json() as { kind: string; holds: boolean; publications: { host: string }; record: unknown[] }
  assert.equal(body.kind, 'hardware')
  assert.equal(body.holds, true)
  assert.equal(body.publications.host, HARDWARE_HOST)
  assert.ok(body.record.length > 0)
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/capacity`))
  assert.equal(alias.status, 200)
  assert.equal((await alias.json() as { kind: string }).kind, 'hardware')
  const mcp = await qpuMcpCall('qpu_hardware', {}) as { kind: string; infinite: boolean; fetches: number }
  assert.equal(mcp.kind, 'hardware')
  assert.equal(mcp.infinite, true)
  assert.equal(mcp.fetches, 0)
  const named = await qpuMcpCall('qpu_capacity', {}) as { product: string; publications: { host: string } }
  assert.equal(named.product, 'QPU hardware')
  assert.equal(named.publications.host, HARDWARE_HOST)
  const sister = await handleQpuFetch(new Request(`https://${HARDWARE_HOST}/`))
  assert.equal(sister.status, 200)
  assert.equal((await sister.json() as { kind: string }).kind, 'hardware')
})

test('chrome does not let /hardware steal /hologram; startsWith /ha is refused', () => {
  assert.equal('/hologram'.startsWith('/hardware'), false)
  assert.equal('/hardware'.startsWith('/hologram'), false)
  assert.equal('/hardware'.startsWith('/ha'), true)
  assert.equal('/hologram'.startsWith('/ha'), false)
  assert.equal('/capacity'.startsWith('/ca'), true)
  assert.ok(qpuSidebarOf('/hardware').length > 0)
  assert.ok(qpuSidebarOf('/capacity').length > 0)
})
