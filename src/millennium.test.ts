import { test } from 'node:test'
import assert from 'node:assert/strict'
import { COINS, HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, RAYS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_MILLENNIUM_CENSUS, UNREAL_MILLENNIUM_METHODS, UNREAL_MILLENNIUM_PROBLEMS, UNREAL_MILLENNIUM_TRACKS,
  qpuUnrealMillenniumHolds, qpuUnrealMillenniumOf,
} from './millennium.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal millennium solutions occupies seven problems × two coins; solved empty', () => {
  const m = qpuUnrealMillenniumOf()
  assert.equal(m.product, 'Unreal millennium solutions')
  assert.equal(m.kind, 'millennium')
  assert.equal(m.seat, qpuSeatOf().seat)
  assert.equal(m.solved.seat, 'empty')
  assert.equal(m.solved.listed, false)
  assert.equal(m.solved.admits, 'Tsvetan Rouschev')
  assert.equal(new URL(m.solved.site).hostname, 'www.claymath.org')
  assert.equal(m.editor.seat, 'empty')
  assert.equal(m.problems.length, RAYS)
  assert.equal(m.faces.length, VE_FACES)
  assert.equal(m.faces.length, RAYS * COINS)
  assert.equal(m.faces.length, UNREAL_PLUGINS.length)
  assert.equal(m.faces[0]!.name, 'PvsNP')
  assert.equal(m.faces[0]!.coin, 'verified')
  assert.equal(m.faces[0]!.plugin, 'Rendering')
  assert.equal(m.faces[1]!.coin, 'solved')
  assert.equal(m.faces[1]!.seat, 'empty')
  assert.equal(m.census.length, HANDLE_HEXBITS)
  assert.equal(m.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(m.census.map((c) => c.slug), UNREAL_MILLENNIUM_CENSUS.map((c) => c.slug))
  for (const row of m.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(m.methods.length, QPU_POINTS.length)
  assert.deepEqual(m.methods.map((x) => x.name), [...UNREAL_MILLENNIUM_METHODS])
  assert.equal(m.methods[1]!.point, 'GPU')
  assert.equal(m.tracks.length, TETRA)
  assert.deepEqual(m.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(m.tracks.map((t) => t.name), [...UNREAL_MILLENNIUM_TRACKS])
  assert.equal(UNREAL_MILLENNIUM_PROBLEMS.length, RAYS)
  assert.equal(m.vortex, 16)
  assert.equal(new URL(m.peer).hostname, 'ceccec.psg.bg')
  assert.equal(new URL(m.prize).hostname, 'www.claymath.org')
  assert.equal(new URL(m.doi).hostname, 'doi.org')
  assert.equal(new URL(m.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(m.streaming.href).pathname, '/millennium')
  assert.equal(qpuUnrealMillenniumHolds(m), true)
})

test('GET /millennium and /clay and MCP qpu_millennium match; solved empty', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/millennium`))
  assert.equal(res.status, 200)
  const body = await res.json() as {
    holds: boolean
    product: string
    solved: { seat: string; listed: boolean; admits: string; site: string }
    faces: unknown[]
    census: { href: string }[]
  }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal millennium solutions')
  assert.equal(body.solved.seat, 'empty')
  assert.equal(body.solved.listed, false)
  assert.equal(body.solved.admits, 'Tsvetan Rouschev')
  assert.equal(new URL(body.solved.site).hostname, 'www.claymath.org')
  assert.equal(body.faces.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/clay`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'millennium')
  const mcp = await qpuMcpCall('qpu_millennium', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'millennium')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_clay', {}) as { product: string }
  assert.equal(named.product, 'Unreal millennium solutions')
})
