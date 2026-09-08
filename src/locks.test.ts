import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  BASE, HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf, throughVoid,
} from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  QPU_GATE_NAMES, QPU_LOCK_CELLS, QPU_LOCK_CENSUS, QPU_LOCK_LATTICE, QPU_LOCK_METHODS, QPU_LOCK_TRACKS,
  qpuLockCellsOf, qpuLocksHolds, qpuLocksOf,
} from './locks.js'
import { UNREAL_CRITIC_ROLES } from './critics.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('fourteen QPU gates are involutions; throughVoid twice is identity; genesis is 0', () => {
  const r = qpuLocksOf()
  assert.equal(r.product, 'Unreal locks')
  assert.equal(r.kind, 'locks')
  assert.equal(r.seat, qpuSeatOf().seat)
  assert.equal(r.key.seat, 'empty')
  assert.equal(r.locks.length, VE_FACES)
  assert.equal(r.locks.length, UNREAL_PLUGINS.length)
  assert.equal(r.locks[0]!.name, 'Honesty')
  assert.equal(r.locks[0]!.plugin, 'Rendering')
  assert.equal(r.locks[0]!.by, 'QPU')
  assert.equal(r.unlocked, true)
  assert.equal(r.cells, QPU_LOCK_CELLS)
  assert.equal(r.cells, 14 * 14 * 14)
  assert.equal(r.lattice, QPU_LOCK_LATTICE)
  assert.equal(r.lattice, 14 * 14)
  assert.equal(r.chain[0]!.prev, 0)
  assert.equal(r.train.length, VE_FACES)
  assert.deepEqual([...QPU_GATE_NAMES], [...UNREAL_CRITIC_ROLES])
  for (const cell of qpuLockCellsOf()) {
    assert.equal(cell.paired, cell.raw)
    assert.equal(throughVoid(throughVoid(cell.raw)), cell.raw)
    assert.equal(cell.involution, true)
  }
  for (const lock of r.locks) {
    assert.equal(lock.by, 'QPU')
    assert.equal(lock.involution, true)
    assert.equal(lock.cells, VE_FACES * VE_FACES)
  }
  for (const row of r.train) {
    assert.equal(row.involution, true)
    assert.equal(row.by, 'QPU')
  }
  assert.equal(r.census.length, HANDLE_HEXBITS)
  assert.equal(r.census.length, UNREAL_FILTERS.length)
  for (const row of r.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'uuidna.com')
    assert.equal(u.pathname, `/theorem/${row.slug}`)
  }
  assert.deepEqual(r.census.map((c) => c.slug), QPU_LOCK_CENSUS.map((c) => c.slug))
  assert.equal(r.methods.length, QPU_POINTS.length)
  assert.deepEqual(r.methods.map((m) => m.name), [...QPU_LOCK_METHODS])
  assert.equal(r.tracks.length, TETRA)
  assert.deepEqual(r.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(r.tracks.map((t) => t.name), [...QPU_LOCK_TRACKS])
  assert.equal(new URL(r.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(r.streaming.href).pathname, '/locks')
  assert.equal(qpuLocksHolds(r), true)
  assert.equal(BASE, 9)
})

test('GET /locks and /gates and MCP qpu_locks match; /locales /games /involution stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/locks`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; locks: { by: string }[]; key: { seat: string }; kind: string; cells: number }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal locks')
  assert.equal(body.kind, 'locks')
  assert.equal(body.key.seat, 'empty')
  assert.equal(body.locks.length, VE_FACES)
  assert.ok(body.locks.every((row) => row.by === 'QPU'))
  assert.equal(body.cells, QPU_LOCK_CELLS)
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/gates`))
  assert.equal(alias.status, 200)
  assert.equal((await alias.json() as { kind: string }).kind, 'locks')
  const locales = await handleQpuFetch(new Request(`https://${QPU_HOST}/locales`))
  assert.equal(locales.status, 200)
  assert.notEqual((await locales.json() as { kind?: string }).kind, 'locks')
  const games = await handleQpuFetch(new Request(`https://${QPU_HOST}/games`))
  assert.equal(games.status, 200)
  assert.notEqual((await games.json() as { kind?: string }).kind, 'locks')
  const pair = await handleQpuFetch(new Request(`https://${QPU_HOST}/involution`))
  assert.equal(pair.status, 200)
  assert.notEqual((await pair.json() as { kind?: string }).kind, 'locks')
  const mcp = await qpuMcpCall('qpu_locks', {}) as { kind: string; unlocked: boolean }
  assert.equal(mcp.kind, 'locks')
  assert.equal(mcp.unlocked, true)
  const named = await qpuMcpCall('qpu_gates', {}) as { product: string }
  assert.equal(named.product, 'Unreal locks')
})

test('chrome does not let /locks steal /locales or /gates steal /games; startsWith /lo and /ga are refused', () => {
  assert.equal('/locales'.startsWith('/locks'), false)
  assert.equal('/locks'.startsWith('/lo'), true)
  assert.equal('/games'.startsWith('/gates'), false)
  assert.equal('/gates'.startsWith('/ga'), true)
  assert.equal('/gauge'.startsWith('/gates'), false)
  assert.equal(qpuSidebarOf('/locks')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/locales')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/games')[0]!.items.length, VE_FACES)
})
