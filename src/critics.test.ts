import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_CRITIC_CENSUS, UNREAL_CRITIC_METHODS, UNREAL_CRITIC_ROLES, UNREAL_CRITIC_TRACKS,
  qpuUnrealCriticsHolds, qpuUnrealCriticsOf,
} from './critics.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal critics occupy fourteen roles, eight uuidna.com tiles, five methods', () => {
  const c = qpuUnrealCriticsOf()
  assert.equal(c.product, 'Unreal critics')
  assert.equal(c.kind, 'critics')
  assert.equal(c.seat, qpuSeatOf().seat)
  assert.equal(c.bench.seat, 'empty')
  assert.equal(c.editor.seat, 'empty')
  assert.equal(c.roles.length, VE_FACES)
  assert.equal(c.roles.length, UNREAL_PLUGINS.length)
  assert.equal(c.roles[0]!.name, 'Honesty')
  assert.equal(c.roles[0]!.plugin, 'Rendering')
  assert.equal(c.census.length, HANDLE_HEXBITS)
  assert.equal(c.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(c.census.map((row) => row.slug), UNREAL_CRITIC_CENSUS.map((row) => row.slug))
  for (const row of c.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'uuidna.com')
    assert.equal(u.pathname, `/theorem/${row.slug}`)
  }
  assert.equal(c.methods.length, QPU_POINTS.length)
  assert.deepEqual(c.methods.map((m) => m.name), [...UNREAL_CRITIC_METHODS])
  assert.equal(c.methods[1]!.point, 'GPU')
  assert.equal(c.tracks.length, TETRA)
  assert.deepEqual(c.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(c.tracks.map((t) => t.name), [...UNREAL_CRITIC_TRACKS])
  assert.equal(UNREAL_CRITIC_ROLES.length, VE_FACES)
  assert.equal(new URL(c.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(c.streaming.href).pathname, '/critics')
  assert.equal(qpuUnrealCriticsHolds(c), true)
})

test('GET /critics and /reviews and MCP qpu_critics match; /cited /quality /insights stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/critics`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; roles: unknown[]; census: { href: string }[]; bench: { seat: string }; kind: string }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal critics')
  assert.equal(body.kind, 'critics')
  assert.equal(body.bench.seat, 'empty')
  assert.equal(body.roles.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/reviews`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'critics')
  const cited = await handleQpuFetch(new Request(`https://${QPU_HOST}/cited`))
  assert.equal(cited.status, 200)
  assert.notEqual((await cited.json() as { kind?: string }).kind, 'critics')
  const quality = await handleQpuFetch(new Request(`https://${QPU_HOST}/quality`))
  assert.equal(quality.status, 200)
  assert.notEqual((await quality.json() as { kind?: string }).kind, 'critics')
  const insights = await handleQpuFetch(new Request(`https://${QPU_HOST}/insights`))
  assert.equal(insights.status, 200)
  assert.notEqual((await insights.json() as { kind?: string }).kind, 'critics')
  const mcp = await qpuMcpCall('qpu_critics', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'critics')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_reviews', {}) as { product: string }
  assert.equal(named.product, 'Unreal critics')
})
