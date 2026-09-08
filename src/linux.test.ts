import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_LINUX_CENSUS, UNREAL_LINUX_DISTROS, UNREAL_LINUX_HOST, UNREAL_LINUX_METHODS, UNREAL_LINUX_TRACKS,
  qpuUnrealLinuxHolds, qpuUnrealLinuxOf,
} from './linux.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal linux occupies fourteen distros, eight linux.uuidna.com tiles, five methods', () => {
  const n = qpuUnrealLinuxOf()
  assert.equal(n.product, 'Unreal linux')
  assert.equal(n.kind, 'linux')
  assert.equal(n.seat, qpuSeatOf().seat)
  assert.equal(n.root.seat, 'empty')
  assert.equal(n.root.host, UNREAL_LINUX_HOST)
  assert.equal(n.root.host, 'linux.uuidna.com')
  assert.equal(n.editor.seat, 'empty')
  assert.equal(n.distros.length, VE_FACES)
  assert.equal(n.distros.length, UNREAL_PLUGINS.length)
  assert.equal(n.distros[0]!.name, 'Linux')
  assert.equal(n.distros[0]!.plugin, 'Rendering')
  assert.equal(n.census.length, HANDLE_HEXBITS)
  assert.equal(n.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(n.census.map((row) => row.slug), UNREAL_LINUX_CENSUS.map((row) => row.slug))
  for (const row of n.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'linux.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(n.methods.length, QPU_POINTS.length)
  assert.deepEqual(n.methods.map((m) => m.name), [...UNREAL_LINUX_METHODS])
  assert.equal(n.methods[1]!.point, 'GPU')
  assert.equal(n.tracks.length, TETRA)
  assert.deepEqual(n.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(n.tracks.map((t) => t.name), [...UNREAL_LINUX_TRACKS])
  assert.equal(UNREAL_LINUX_DISTROS.length, VE_FACES)
  assert.equal(new URL(n.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(n.streaming.href).pathname, '/linux')
  assert.equal(qpuUnrealLinuxHolds(n), true)
})

test('GET /linux and /uname and MCP qpu_linux match; /kernel /boot /uuidna stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/linux`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; distros: unknown[]; census: { href: string }[]; root: { seat: string; host: string }; kind: string }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal linux')
  assert.equal(body.kind, 'linux')
  assert.equal(body.root.seat, 'empty')
  assert.equal(body.root.host, 'linux.uuidna.com')
  assert.equal(body.distros.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'linux.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/uname`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'linux')
  const kernel = await handleQpuFetch(new Request(`https://${QPU_HOST}/kernel`))
  assert.equal(kernel.status, 200)
  assert.equal((await kernel.json() as { kind?: string }).kind, 'kernel')
  const boot = await handleQpuFetch(new Request(`https://${QPU_HOST}/boot`))
  assert.equal(boot.status, 200)
  assert.notEqual((await boot.json() as { kind?: string }).kind, 'linux')
  const uuidna = await handleQpuFetch(new Request(`https://${QPU_HOST}/uuidna`))
  assert.equal(uuidna.status, 200)
  assert.equal((await uuidna.json() as { kind?: string }).kind, 'kernel')
  const mcp = await qpuMcpCall('qpu_linux', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'linux')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_uname', {}) as { product: string }
  assert.equal(named.product, 'Unreal linux')
})
