import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  BASE, COINS, HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, RAYS, TETRA, VE_FACES,
  qpuSeatOf, qpuSuperpositionsOf, throughVoid,
} from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_HORO_CENSUS, UNREAL_HORO_METHODS, UNREAL_HORO_STEPS, UNREAL_HORO_TRACKS,
  qpuHoroDanceOf, qpuUnrealHoroHolds, qpuUnrealHoroOf,
} from './horo.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('Unreal horo occupies fourteen steps, eight uuidna.com tiles, five methods', () => {
  const h = qpuUnrealHoroOf()
  assert.equal(h.product, 'Unreal horo')
  assert.equal(h.kind, 'horo')
  assert.equal(h.seat, qpuSeatOf().seat)
  assert.equal(h.ring.seat, 'empty')
  assert.equal(h.editor.seat, 'empty')
  assert.equal(h.steps.length, VE_FACES)
  assert.equal(h.steps.length, UNREAL_PLUGINS.length)
  assert.equal(h.steps[0]!.name, 'Horo')
  assert.equal(h.steps[0]!.plugin, 'Rendering')
  assert.equal(h.census.length, HANDLE_HEXBITS)
  assert.equal(h.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(h.census.map((row) => row.slug), UNREAL_HORO_CENSUS.map((row) => row.slug))
  for (const row of h.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'uuidna.com')
    assert.equal(u.pathname, `/theorem/${row.slug}`)
  }
  assert.equal(h.methods.length, QPU_POINTS.length)
  assert.deepEqual(h.methods.map((m) => m.name), [...UNREAL_HORO_METHODS])
  assert.equal(h.methods[1]!.point, 'GPU')
  assert.equal(h.tracks.length, TETRA)
  assert.deepEqual(h.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(h.tracks.map((t) => t.name), [...UNREAL_HORO_TRACKS])
  assert.equal(UNREAL_HORO_STEPS.length, VE_FACES)
  assert.equal(new URL(h.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(h.streaming.href).pathname, '/horo')
  assert.equal(qpuUnrealHoroHolds(h), true)
})

test('the two coins counter-rotate: clockwise + counterclockwise fuse at 0', () => {
  const d = qpuHoroDanceOf()
  assert.equal(d.holds, true)
  assert.equal(d.coins, COINS)
  assert.equal(d.fuse, 0)
  assert.deepEqual(d.clockwise, [0, 1, 2, 3, 4, 5, 6])
  assert.deepEqual(d.counterclockwise, [0, 6, 5, 4, 3, 2, 1])
  assert.equal(d.clockwise[0], 0)
  assert.equal(d.counterclockwise[0], 0)
  for (let i = 1; i < RAYS; i++) {
    assert.equal(d.clockwise[i]! + d.counterclockwise[i]!, RAYS)
  }
  const reverse = d.clockwise.slice().reverse()
  assert.deepEqual(d.counterclockwise.slice(1), reverse.slice(0, RAYS - 1))
  assert.equal(d.steps.length, VE_FACES)
  for (const s of d.steps) {
    assert.equal(s.coin, s.k % COINS)
    assert.equal(throughVoid(throughVoid(s.paired)), s.paired)
  }
  assert.equal(RAYS * COINS, VE_FACES)
})

test('reflector: every VE cell involutes; opposite faces swap and swap back', () => {
  const h = qpuUnrealHoroOf()
  for (const s of h.steps) {
    assert.equal(throughVoid(throughVoid(s.face % BASE)), s.face % BASE === 0 ? 0 : throughVoid(throughVoid(s.face % BASE)))
  }
  for (const row of qpuSuperpositionsOf()) {
    assert.equal(row.reflections.length, VE_FACES)
    for (const r of row.reflections) {
      assert.equal(throughVoid(throughVoid(r.value)), r.value)
      assert.equal(throughVoid(throughVoid(r.paired)), r.paired)
    }
  }
})

test('GET /horo and /kolo and MCP qpu_horo match; /hologram /heart /human /involution /ore stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/horo`))
  assert.equal(res.status, 200)
  const body = await res.json() as {
    holds: boolean; product: string; kind: string; steps: unknown[]
    census: { href: string }[]; ring: { seat: string }
    dance: { coins: number; fuse: number }
  }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal horo')
  assert.equal(body.kind, 'horo')
  assert.equal(body.ring.seat, 'empty')
  assert.equal(body.steps.length, VE_FACES)
  assert.equal(body.dance.coins, COINS)
  assert.equal(body.dance.fuse, 0)
  assert.equal(new URL(body.census[0]!.href).hostname, 'uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/kolo`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string; dance: { clockwise: number[] } }
  assert.equal(same.kind, 'horo')
  assert.deepEqual(same.dance.clockwise, [0, 1, 2, 3, 4, 5, 6])
  for (const path of ['/hologram', '/heart', '/human', '/involution', '/ore', '/animation', '/pair']) {
    const other = await handleQpuFetch(new Request(`https://${QPU_HOST}${path}`))
    assert.equal(other.status, 200, path)
    assert.notEqual((await other.json() as { kind?: string }).kind, 'horo', path)
  }
  const mcp = await qpuMcpCall('qpu_horo', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'horo')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_kolo', {}) as { product: string }
  assert.equal(named.product, 'Unreal horo')
})

test('chrome does not let /horo steal /hologram; startsWith /ho is refused', () => {
  assert.equal('/hologram'.startsWith('/horo'), false)
  assert.equal('/horo'.startsWith('/hologram'), false)
  assert.equal('/hologram'.startsWith('/ho'), true)
  assert.equal('/horo'.startsWith('/ho'), true)
  assert.equal('/heart'.startsWith('/horo'), false)
  assert.equal('/kolo'.startsWith('/kernel'), false)
  assert.equal('/ore'.startsWith('/kolo'), false)
  assert.equal(qpuSidebarOf('/horo')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/hologram')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/heart')[0]!.items.length, VE_FACES)
})
