import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_LIBRARY_CENSUS, UNREAL_LIBRARY_METHODS, UNREAL_LIBRARY_PACKS, UNREAL_LIBRARY_TRACKS,
  qpuUnrealLibraryHolds, qpuUnrealLibraryOf,
} from './library.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal library occupies fourteen packs, eight Epic docs, five methods', () => {
  const l = qpuUnrealLibraryOf()
  assert.equal(l.product, 'Unreal library')
  assert.equal(l.kind, 'library')
  assert.equal(l.seat, qpuSeatOf().seat)
  assert.equal(l.vault.seat, 'empty')
  assert.equal(l.editor.seat, 'empty')
  assert.equal(l.packs.length, VE_FACES)
  assert.equal(l.packs.length, UNREAL_PLUGINS.length)
  assert.equal(l.packs[0]!.name, 'Fab')
  assert.equal(l.packs[0]!.plugin, 'Rendering')
  assert.equal(l.census.length, HANDLE_HEXBITS)
  assert.equal(l.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(l.census.map((c) => c.slug), UNREAL_LIBRARY_CENSUS.map((c) => c.slug))
  for (const row of l.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(l.methods.length, QPU_POINTS.length)
  assert.deepEqual(l.methods.map((m) => m.name), [...UNREAL_LIBRARY_METHODS])
  assert.equal(l.methods[1]!.point, 'GPU')
  assert.equal(l.tracks.length, TETRA)
  assert.deepEqual(l.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(l.tracks.map((t) => t.name), [...UNREAL_LIBRARY_TRACKS])
  assert.equal(UNREAL_LIBRARY_PACKS.length, VE_FACES)
  assert.equal(new URL(l.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(l.streaming.href).pathname, '/library')
  assert.equal(qpuUnrealLibraryHolds(l), true)
})

test('GET /library and /fab and MCP qpu_library match; /apps /art /docs stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/library`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; packs: unknown[]; census: { href: string }[]; vault: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal library')
  assert.equal(body.vault.seat, 'empty')
  assert.equal(body.packs.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/fab`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'library')
  const apps = await handleQpuFetch(new Request(`https://${QPU_HOST}/apps`))
  assert.equal(apps.status, 200)
  assert.notEqual((await apps.json() as { kind?: string }).kind, 'library')
  const art = await handleQpuFetch(new Request(`https://${QPU_HOST}/art`))
  assert.equal(art.status, 200)
  assert.notEqual((await art.json() as { kind?: string }).kind, 'library')
  const docs = await handleQpuFetch(new Request(`https://${QPU_HOST}/docs`))
  assert.equal(docs.status, 200)
  assert.notEqual((await docs.json() as { kind?: string }).kind, 'library')
  const mcp = await qpuMcpCall('qpu_library', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'library')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_fab', {}) as { product: string }
  assert.equal(named.product, 'Unreal library')
})
