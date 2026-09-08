import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_NEXT_CENSUS, UNREAL_NEXT_HOST, UNREAL_NEXT_LANES, UNREAL_NEXT_METHODS, UNREAL_NEXT_TRACKS,
  qpuUnrealNextHolds, qpuUnrealNextOf,
} from './next.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal next occupies fourteen lanes, eight next.uuidna.com tiles, five methods', () => {
  const n = qpuUnrealNextOf()
  assert.equal(n.product, 'Unreal next')
  assert.equal(n.kind, 'next')
  assert.equal(n.seat, qpuSeatOf().seat)
  assert.equal(n.canary.seat, 'empty')
  assert.equal(n.canary.host, UNREAL_NEXT_HOST)
  assert.equal(n.canary.host, 'next.uuidna.com')
  assert.equal(n.editor.seat, 'empty')
  assert.equal(n.lanes.length, VE_FACES)
  assert.equal(n.lanes.length, UNREAL_PLUGINS.length)
  assert.equal(n.lanes[0]!.name, 'Next')
  assert.equal(n.lanes[0]!.plugin, 'Rendering')
  assert.equal(n.census.length, HANDLE_HEXBITS)
  assert.equal(n.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(n.census.map((row) => row.slug), UNREAL_NEXT_CENSUS.map((row) => row.slug))
  for (const row of n.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'next.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(n.methods.length, QPU_POINTS.length)
  assert.deepEqual(n.methods.map((m) => m.name), [...UNREAL_NEXT_METHODS])
  assert.equal(n.methods[1]!.point, 'GPU')
  assert.equal(n.tracks.length, TETRA)
  assert.deepEqual(n.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(n.tracks.map((t) => t.name), [...UNREAL_NEXT_TRACKS])
  assert.equal(UNREAL_NEXT_LANES.length, VE_FACES)
  assert.equal(new URL(n.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(n.streaming.href).pathname, '/next')
  assert.equal(qpuUnrealNextHolds(n), true)
})

test('GET /next and /canary and MCP qpu_next match; /realize /releases /uuidna stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/next`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; lanes: unknown[]; census: { href: string }[]; canary: { seat: string; host: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal next')
  assert.equal(body.canary.seat, 'empty')
  assert.equal(body.canary.host, 'next.uuidna.com')
  assert.equal(body.lanes.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'next.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/canary`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'next')
  const realize = await handleQpuFetch(new Request(`https://${QPU_HOST}/realize`))
  assert.equal(realize.status, 200)
  assert.notEqual((await realize.json() as { kind?: string }).kind, 'next')
  const releases = await handleQpuFetch(new Request(`https://${QPU_HOST}/releases`))
  assert.equal(releases.status, 200)
  assert.notEqual((await releases.json() as { kind?: string }).kind, 'next')
  const kernel = await handleQpuFetch(new Request(`https://${QPU_HOST}/uuidna`))
  assert.equal(kernel.status, 200)
  assert.notEqual((await kernel.json() as { kind?: string }).kind, 'next')
  const mcp = await qpuMcpCall('qpu_next', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'next')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_canary', {}) as { product: string }
  assert.equal(named.product, 'Unreal next')
})
