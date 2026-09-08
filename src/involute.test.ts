import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_INVOLUTE_CENSUS, UNREAL_INVOLUTE_HOST, UNREAL_INVOLUTE_METHODS, UNREAL_INVOLUTE_TEETH, UNREAL_INVOLUTE_TRACKS,
  qpuUnrealInvoluteHolds, qpuUnrealInvoluteOf,
} from './involute.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('Unreal involute occupies fourteen teeth, eight involute.uuidna.com tiles, five methods', () => {
  const v = qpuUnrealInvoluteOf()
  assert.equal(v.product, 'Unreal involute')
  assert.equal(v.kind, 'involute')
  assert.equal(v.seat, qpuSeatOf().seat)
  assert.equal(v.tooth.seat, 'empty')
  assert.equal(v.tooth.host, UNREAL_INVOLUTE_HOST)
  assert.equal(v.tooth.host, 'involute.uuidna.com')
  assert.equal(v.editor.seat, 'empty')
  assert.equal(v.teeth.length, VE_FACES)
  assert.equal(v.teeth.length, UNREAL_PLUGINS.length)
  assert.equal(v.teeth[0]!.name, 'Involute')
  assert.equal(v.teeth[0]!.plugin, 'Rendering')
  assert.equal(v.census.length, HANDLE_HEXBITS)
  assert.equal(v.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(v.census.map((row) => row.slug), UNREAL_INVOLUTE_CENSUS.map((row) => row.slug))
  for (const row of v.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'involute.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(v.methods.length, QPU_POINTS.length)
  assert.deepEqual(v.methods.map((m) => m.name), [...UNREAL_INVOLUTE_METHODS])
  assert.equal(v.methods[1]!.point, 'GPU')
  assert.equal(v.tracks.length, TETRA)
  assert.deepEqual(v.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(v.tracks.map((t) => t.name), [...UNREAL_INVOLUTE_TRACKS])
  assert.equal(UNREAL_INVOLUTE_TEETH.length, VE_FACES)
  assert.equal(new URL(v.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(v.streaming.href).pathname, '/involute')
  assert.equal(qpuUnrealInvoluteHolds(v), true)
})

test('GET /involute and /gear and MCP qpu_involute match; /involution /pair /experience stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/involute`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; teeth: unknown[]; census: { href: string }[]; tooth: { seat: string; host: string }; kind: string }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal involute')
  assert.equal(body.kind, 'involute')
  assert.equal(body.tooth.seat, 'empty')
  assert.equal(body.tooth.host, 'involute.uuidna.com')
  assert.equal(body.teeth.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'involute.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/gear`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'involute')
  const involution = await handleQpuFetch(new Request(`https://${QPU_HOST}/involution`))
  assert.equal(involution.status, 200)
  assert.equal((await involution.json() as { kind?: string }).kind, 'involution')
  const pair = await handleQpuFetch(new Request(`https://${QPU_HOST}/pair`))
  assert.equal(pair.status, 200)
  assert.notEqual((await pair.json() as { kind?: string }).kind, 'involute')
  const experience = await handleQpuFetch(new Request(`https://${QPU_HOST}/experience`))
  assert.equal(experience.status, 200)
  assert.notEqual((await experience.json() as { kind?: string }).kind, 'involute')
  const mcp = await qpuMcpCall('qpu_involute', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'involute')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_gear', {}) as { product: string }
  assert.equal(named.product, 'Unreal involute')
})

test('chrome does not let /involute steal /involution', () => {
  assert.equal('/involution'.startsWith('/involute'), false)
  assert.equal('/involute'.startsWith('/involution'), false)
  const involute = qpuSidebarOf('/involute')
  const involution = qpuSidebarOf('/involution')
  assert.equal(involute[0]!.items.length, VE_FACES)
  assert.equal(involution[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/gear')[0]!.items.length, VE_FACES)
})
