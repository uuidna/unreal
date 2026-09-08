import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_AUTH_CENSUS, UNREAL_AUTH_CLAIMS, UNREAL_AUTH_HOST, UNREAL_AUTH_METHODS, UNREAL_AUTH_TRACKS,
  qpuUnrealAuthHolds, qpuUnrealAuthOf,
} from './auth.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal auth occupies fourteen claims, eight auth.uuidna.com tiles, five methods', () => {
  const a = qpuUnrealAuthOf()
  assert.equal(a.product, 'Unreal auth')
  assert.equal(a.kind, 'auth')
  assert.equal(a.seat, qpuSeatOf().seat)
  assert.equal(a.session.seat, 'empty')
  assert.equal(a.session.host, UNREAL_AUTH_HOST)
  assert.equal(a.session.host, 'auth.uuidna.com')
  assert.equal(a.editor.seat, 'empty')
  assert.equal(a.claims.length, VE_FACES)
  assert.equal(a.claims.length, UNREAL_PLUGINS.length)
  assert.equal(a.claims[0]!.name, 'Session')
  assert.equal(a.claims[0]!.plugin, 'Rendering')
  assert.equal(a.census.length, HANDLE_HEXBITS)
  assert.equal(a.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(a.census.map((row) => row.slug), UNREAL_AUTH_CENSUS.map((row) => row.slug))
  for (const row of a.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'auth.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(a.methods.length, QPU_POINTS.length)
  assert.deepEqual(a.methods.map((m) => m.name), [...UNREAL_AUTH_METHODS])
  assert.equal(a.methods[1]!.point, 'GPU')
  assert.equal(a.tracks.length, TETRA)
  assert.deepEqual(a.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(a.tracks.map((t) => t.name), [...UNREAL_AUTH_TRACKS])
  assert.equal(UNREAL_AUTH_CLAIMS.length, VE_FACES)
  assert.equal(new URL(a.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(a.streaming.href).pathname, '/auth')
  assert.equal(qpuUnrealAuthHolds(a), true)
})

test('GET /auth and /session and MCP qpu_auth match; /seat /roles /player stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/auth`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; claims: unknown[]; census: { href: string }[]; session: { seat: string; host: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal auth')
  assert.equal(body.session.seat, 'empty')
  assert.equal(body.session.host, 'auth.uuidna.com')
  assert.equal(body.claims.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'auth.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/session`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'auth')
  const seat = await handleQpuFetch(new Request(`https://${QPU_HOST}/seat`))
  assert.equal(seat.status, 200)
  assert.notEqual((await seat.json() as { kind?: string }).kind, 'auth')
  const roles = await handleQpuFetch(new Request(`https://${QPU_HOST}/roles`))
  assert.equal(roles.status, 200)
  assert.notEqual((await roles.json() as { kind?: string }).kind, 'auth')
  const player = await handleQpuFetch(new Request(`https://${QPU_HOST}/player`))
  assert.equal(player.status, 200)
  assert.notEqual((await player.json() as { kind?: string }).kind, 'auth')
  const mcp = await qpuMcpCall('qpu_auth', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'auth')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_session', {}) as { product: string }
  assert.equal(named.product, 'Unreal auth')
})
