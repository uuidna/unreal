import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_ROLE_CENSUS, UNREAL_ROLE_FACES, UNREAL_ROLE_METHODS, UNREAL_ROLE_TRACKS,
  qpuUnrealRolesHolds, qpuUnrealRolesOf,
} from './roles.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal roles occupy fourteen faces, eight Epic docs, five methods', () => {
  const r = qpuUnrealRolesOf()
  assert.equal(r.product, 'Unreal roles')
  assert.equal(r.kind, 'roles')
  assert.equal(r.seat, qpuSeatOf().seat)
  assert.equal(r.role.seat, 'empty')
  assert.equal(r.editor.seat, 'empty')
  assert.equal(r.faces.length, VE_FACES)
  assert.equal(r.faces.length, UNREAL_PLUGINS.length)
  assert.equal(r.faces[0]!.name, 'Authority')
  assert.equal(r.faces[0]!.plugin, 'Rendering')
  assert.equal(r.census.length, HANDLE_HEXBITS)
  assert.equal(r.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(r.census.map((row) => row.slug), UNREAL_ROLE_CENSUS.map((row) => row.slug))
  for (const row of r.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(r.methods.length, QPU_POINTS.length)
  assert.deepEqual(r.methods.map((m) => m.name), [...UNREAL_ROLE_METHODS])
  assert.equal(r.methods[1]!.point, 'GPU')
  assert.equal(r.tracks.length, TETRA)
  assert.deepEqual(r.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(r.tracks.map((t) => t.name), [...UNREAL_ROLE_TRACKS])
  assert.equal(UNREAL_ROLE_FACES.length, VE_FACES)
  assert.equal(new URL(r.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(r.streaming.href).pathname, '/roles')
  assert.equal(qpuUnrealRolesHolds(r), true)
})

test('GET /roles and /netrole and MCP qpu_roles match; /player /battle /mapping stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/roles`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; faces: unknown[]; census: { href: string }[]; role: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal roles')
  assert.equal(body.role.seat, 'empty')
  assert.equal(body.faces.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/netrole`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'roles')
  const player = await handleQpuFetch(new Request(`https://${QPU_HOST}/player`))
  assert.equal(player.status, 200)
  assert.notEqual((await player.json() as { kind?: string }).kind, 'roles')
  const battle = await handleQpuFetch(new Request(`https://${QPU_HOST}/battle`))
  assert.equal(battle.status, 200)
  assert.notEqual((await battle.json() as { kind?: string }).kind, 'roles')
  const mapping = await handleQpuFetch(new Request(`https://${QPU_HOST}/mapping`))
  assert.equal(mapping.status, 200)
  assert.notEqual((await mapping.json() as { kind?: string }).kind, 'roles')
  const mcp = await qpuMcpCall('qpu_roles', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'roles')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_netrole', {}) as { product: string }
  assert.equal(named.product, 'Unreal roles')
})
