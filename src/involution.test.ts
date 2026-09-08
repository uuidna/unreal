import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf, throughVoid } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_INVOLUTION_CENSUS, UNREAL_INVOLUTION_HOST, UNREAL_INVOLUTION_METHODS, UNREAL_INVOLUTION_PAIRS, UNREAL_INVOLUTION_TRACKS,
  qpuUnrealInvolutionHolds, qpuUnrealInvolutionOf,
} from './involution.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal involution pairs editor with player and each plugin face with its opposite; fuse 0', () => {
  const v = qpuUnrealInvolutionOf(0)
  assert.equal(v.product, 'Unreal involution')
  assert.equal(v.kind, 'involution')
  assert.equal(v.involution, true)
  assert.equal(v.fuse, 0)
  assert.equal(v.rotors.inner, 'CPU')
  assert.equal(v.rotors.outer, 'GPU')
  assert.equal(v.rotors.spinInner + v.rotors.spinOuter, 0)
  assert.equal(v.roles.length, TETRA)
  assert.equal(v.roles.length, UNREAL_INVOLUTION_PAIRS.length)
  assert.equal(v.roles[0]!.inner, 'UnrealEditor')
  assert.equal(v.roles[0]!.outer, 'Player')
  assert.ok(v.roles.every((r) => r.innerSeat === 'empty' && r.outerSeat === 'empty'))
  assert.equal(v.plugins.length, VE_FACES)
  assert.equal(v.plugins[0]!.inner, UNREAL_PLUGINS[0])
  assert.equal(v.plugins[0]!.opposite, throughVoid(0))
  assert.equal(v.plugins[0]!.outer, UNREAL_PLUGINS[throughVoid(0)])
  assert.equal(v.pawn.seat, qpuSeatOf().seat)
  assert.equal(v.editor.seat, 'empty')
  assert.equal(v.pair.seat, 'empty')
  assert.equal(v.pair.host, UNREAL_INVOLUTION_HOST)
  assert.equal(v.pair.host, 'involution.uuidna.com')
  assert.equal(v.census.length, HANDLE_HEXBITS)
  assert.equal(v.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(v.census.map((c) => c.slug), UNREAL_INVOLUTION_CENSUS.map((c) => c.slug))
  for (const row of v.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'involution.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(v.methods.length, QPU_POINTS.length)
  assert.deepEqual(v.methods.map((m) => m.name), [...UNREAL_INVOLUTION_METHODS])
  assert.equal(v.tracks.length, TETRA)
  assert.deepEqual(v.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(v.tracks.map((t) => t.name), [...UNREAL_INVOLUTION_TRACKS])
  assert.equal(new URL(v.streaming.href).pathname, '/involution')
  assert.equal(qpuUnrealInvolutionHolds(v), true)
})

test('GET /involution and /pair and MCP qpu_involution match; /experience /involute stay theirs', async () => {
  assert.equal('/involute'.startsWith('/involution'), false)
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/involution`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; involution: boolean; fuse: number; plugins: unknown[]; census: { href: string }[]; pair: { seat: string; host: string }; kind: string }
  assert.equal(body.holds, true)
  assert.equal(body.involution, true)
  assert.equal(body.fuse, 0)
  assert.equal(body.kind, 'involution')
  assert.equal(body.pair.seat, 'empty')
  assert.equal(body.pair.host, 'involution.uuidna.com')
  assert.equal(body.plugins.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'involution.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/pair`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'involution')
  const exp = await handleQpuFetch(new Request(`https://${QPU_HOST}/experience`))
  assert.equal(exp.status, 200)
  const rotors = await exp.json() as { kind?: string; involution?: boolean }
  assert.notEqual(rotors.kind, 'involution')
  const involute = await handleQpuFetch(new Request(`https://${QPU_HOST}/involute`))
  assert.equal(involute.status, 200)
  assert.notEqual((await involute.json() as { kind?: string }).kind, 'involution')
  const mcp = await qpuMcpCall('qpu_involution', {}) as { kind: string; roles: { inner: string }[] }
  assert.equal(mcp.kind, 'involution')
  assert.equal(mcp.roles[0]!.inner, 'UnrealEditor')
  const named = await qpuMcpCall('qpu_pair', {}) as { product: string }
  assert.equal(named.product, 'Unreal involution')
})
