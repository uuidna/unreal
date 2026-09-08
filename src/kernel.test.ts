import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_KERNEL_CENSUS, UNREAL_KERNEL_FACES, UNREAL_KERNEL_HOST, UNREAL_KERNEL_METHODS, UNREAL_KERNEL_TRACKS,
  qpuUnrealKernelHolds, qpuUnrealKernelOf,
} from './kernel.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal uuidna occupies fourteen faces, eight uuidna.com tiles, five methods', () => {
  const k = qpuUnrealKernelOf()
  assert.equal(k.product, 'Unreal uuidna')
  assert.equal(k.kind, 'kernel')
  assert.equal(k.seat, qpuSeatOf().seat)
  assert.equal(k.apex.seat, 'empty')
  assert.equal(k.apex.host, UNREAL_KERNEL_HOST)
  assert.equal(k.apex.host, 'uuidna.com')
  assert.equal(k.editor.seat, 'empty')
  assert.equal(k.faces.length, VE_FACES)
  assert.equal(k.faces.length, UNREAL_PLUGINS.length)
  assert.equal(k.faces[0]!.name, 'Apex')
  assert.equal(k.faces[0]!.plugin, 'Rendering')
  assert.equal(k.census.length, HANDLE_HEXBITS)
  assert.equal(k.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(k.census.map((row) => row.slug), UNREAL_KERNEL_CENSUS.map((row) => row.slug))
  for (const row of k.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(k.methods.length, QPU_POINTS.length)
  assert.deepEqual(k.methods.map((m) => m.name), [...UNREAL_KERNEL_METHODS])
  assert.equal(k.methods[1]!.point, 'GPU')
  assert.equal(k.tracks.length, TETRA)
  assert.deepEqual(k.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(k.tracks.map((t) => t.name), [...UNREAL_KERNEL_TRACKS])
  assert.equal(UNREAL_KERNEL_FACES.length, VE_FACES)
  assert.equal(new URL(k.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(k.streaming.href).pathname, '/uuidna')
  assert.equal(qpuUnrealKernelHolds(k), true)
})

test('GET /uuidna and /kernel and MCP qpu_uuidna match; /theorems /axioms /standing stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/uuidna`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; faces: unknown[]; census: { href: string }[]; apex: { seat: string; host: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal uuidna')
  assert.equal(body.apex.seat, 'empty')
  assert.equal(body.apex.host, 'uuidna.com')
  assert.equal(body.faces.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/kernel`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'kernel')
  const theorems = await handleQpuFetch(new Request(`https://${QPU_HOST}/theorems`))
  assert.equal(theorems.status, 200)
  assert.notEqual((await theorems.json() as { kind?: string }).kind, 'kernel')
  const axioms = await handleQpuFetch(new Request(`https://${QPU_HOST}/axioms`))
  assert.equal(axioms.status, 200)
  assert.notEqual((await axioms.json() as { kind?: string }).kind, 'kernel')
  const standing = await handleQpuFetch(new Request(`https://${QPU_HOST}/standing`))
  assert.equal(standing.status, 200)
  assert.notEqual((await standing.json() as { kind?: string }).kind, 'kernel')
  const mcp = await qpuMcpCall('qpu_uuidna', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'kernel')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_kernel', {}) as { product: string }
  assert.equal(named.product, 'Unreal uuidna')
})
