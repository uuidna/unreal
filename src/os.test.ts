import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_OS_CENSUS, UNREAL_OS_HOST, UNREAL_OS_IMAGES, UNREAL_OS_METHODS, UNREAL_OS_TRACKS,
  qpuUnrealOsHolds, qpuUnrealOsOf,
} from './os.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('Unreal os occupies fourteen images, eight os.uuidna.com tiles, five methods', () => {
  const row = qpuUnrealOsOf()
  assert.equal(row.product, 'Unreal os')
  assert.equal(row.kind, 'os')
  assert.equal(row.seat, qpuSeatOf().seat)
  assert.equal(row.iso.seat, 'empty')
  assert.equal(row.iso.host, UNREAL_OS_HOST)
  assert.equal(row.iso.host, 'os.uuidna.com')
  assert.equal(row.editor.seat, 'empty')
  assert.equal(row.images.length, VE_FACES)
  assert.equal(row.images.length, UNREAL_PLUGINS.length)
  assert.equal(row.images[0]!.name, 'Os')
  assert.equal(row.images[0]!.plugin, 'Rendering')
  assert.equal(row.census.length, HANDLE_HEXBITS)
  assert.equal(row.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(row.census.map((c) => c.slug), UNREAL_OS_CENSUS.map((c) => c.slug))
  assert.equal(row.census[0]!.slug, 'install')
  for (const c of row.census) {
    const u = new URL(c.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'os.uuidna.com')
    assert.equal(u.pathname, `/${c.slug}`)
  }
  assert.equal(row.methods.length, QPU_POINTS.length)
  assert.deepEqual(row.methods.map((m) => m.name), [...UNREAL_OS_METHODS])
  assert.equal(row.methods[1]!.point, 'GPU')
  assert.equal(row.tracks.length, TETRA)
  assert.deepEqual(row.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(row.tracks.map((t) => t.name), [...UNREAL_OS_TRACKS])
  assert.equal(UNREAL_OS_IMAGES.length, VE_FACES)
  assert.equal(new URL(row.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(row.streaming.href).pathname, '/install')
  assert.equal(qpuUnrealOsHolds(row), true)
})

test('GET /install and /iso and MCP qpu_os match; /boot /linux /kernel stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/install`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; images: unknown[]; census: { href: string }[]; iso: { seat: string; host: string }; kind: string }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal os')
  assert.equal(body.kind, 'os')
  assert.equal(body.iso.seat, 'empty')
  assert.equal(body.iso.host, 'os.uuidna.com')
  assert.equal(body.images.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'os.uuidna.com')
  assert.equal(new URL(body.census[0]!.href).pathname, '/install')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/iso`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'os')
  const boot = await handleQpuFetch(new Request(`https://${QPU_HOST}/boot`))
  assert.equal(boot.status, 200)
  assert.notEqual((await boot.json() as { kind?: string }).kind, 'os')
  const linux = await handleQpuFetch(new Request(`https://${QPU_HOST}/linux`))
  assert.equal(linux.status, 200)
  assert.notEqual((await linux.json() as { kind?: string }).kind, 'os')
  const kernel = await handleQpuFetch(new Request(`https://${QPU_HOST}/kernel`))
  assert.equal(kernel.status, 200)
  assert.notEqual((await kernel.json() as { kind?: string }).kind, 'os')
  const mcp = await qpuMcpCall('qpu_os', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'os')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_iso', {}) as { product: string }
  assert.equal(named.product, 'Unreal os')
})

test('chrome /install does not steal /linux', () => {
  assert.equal(qpuSidebarOf('/install')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/iso')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/linux')[0]!.items.length, VE_FACES)
})
