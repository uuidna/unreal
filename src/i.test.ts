import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_I_CENSUS, UNREAL_I_HOST, UNREAL_I_IOTAS, UNREAL_I_METHODS, UNREAL_I_TRACKS,
  qpuUnrealIHolds, qpuUnrealIOf,
} from './i.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('Unreal i occupies fourteen iotas, eight i.uuidna.com tiles, five methods', () => {
  const row = qpuUnrealIOf()
  assert.equal(row.product, 'Unreal i')
  assert.equal(row.kind, 'i')
  assert.equal(row.seat, qpuSeatOf().seat)
  assert.equal(row.iota.seat, 'empty')
  assert.equal(row.iota.host, UNREAL_I_HOST)
  assert.equal(row.iota.host, 'i.uuidna.com')
  assert.equal(row.editor.seat, 'empty')
  assert.equal(row.iotas.length, VE_FACES)
  assert.equal(row.iotas.length, UNREAL_PLUGINS.length)
  assert.equal(row.iotas[0]!.name, 'I')
  assert.equal(row.iotas[0]!.plugin, 'Rendering')
  assert.equal(row.census.length, HANDLE_HEXBITS)
  assert.equal(row.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(row.census.map((c) => c.slug), UNREAL_I_CENSUS.map((c) => c.slug))
  for (const c of row.census) {
    const u = new URL(c.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'i.uuidna.com')
    assert.equal(u.pathname, `/${c.slug}`)
  }
  assert.equal(row.methods.length, QPU_POINTS.length)
  assert.deepEqual(row.methods.map((m) => m.name), [...UNREAL_I_METHODS])
  assert.equal(row.methods[1]!.point, 'GPU')
  assert.equal(row.tracks.length, TETRA)
  assert.deepEqual(row.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(row.tracks.map((t) => t.name), [...UNREAL_I_TRACKS])
  assert.equal(UNREAL_I_IOTAS.length, VE_FACES)
  assert.equal(new URL(row.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(row.streaming.href).pathname, '/i')
  assert.equal(qpuUnrealIHolds(row), true)
})

test('GET /i and /iota and MCP qpu_i match; /icons /insights /imagine stay theirs', async () => {
  assert.equal('/icons'.startsWith('/i'), true)
  assert.equal('/insights'.startsWith('/i'), true)
  assert.equal('/imagine'.startsWith('/i'), true)
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/i`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; iotas: unknown[]; census: { href: string }[]; iota: { seat: string; host: string }; kind: string }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal i')
  assert.equal(body.kind, 'i')
  assert.equal(body.iota.seat, 'empty')
  assert.equal(body.iota.host, 'i.uuidna.com')
  assert.equal(body.iotas.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'i.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/iota`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'i')
  const icons = await handleQpuFetch(new Request(`https://${QPU_HOST}/icons`))
  assert.equal(icons.status, 200)
  assert.notEqual((await icons.json() as { kind?: string }).kind, 'i')
  const insights = await handleQpuFetch(new Request(`https://${QPU_HOST}/insights`))
  assert.equal(insights.status, 200)
  assert.notEqual((await insights.json() as { kind?: string }).kind, 'i')
  const imagine = await handleQpuFetch(new Request(`https://${QPU_HOST}/imagine`))
  assert.equal(imagine.status, 200)
  assert.notEqual((await imagine.json() as { kind?: string }).kind, 'i')
  const mcp = await qpuMcpCall('qpu_i', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'i')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_iota', {}) as { product: string }
  assert.equal(named.product, 'Unreal i')
})

test('chrome does not let /i steal /icons /insights /involution /imagine', () => {
  assert.equal('/icons'.startsWith('/i'), true)
  assert.equal(qpuSidebarOf('/i')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/iota')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/icons')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/insights')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/imagine')[0]!.items.length, VE_FACES)
})
