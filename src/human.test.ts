import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_HUMAN_CENSUS, UNREAL_HUMAN_METHODS, UNREAL_HUMAN_PARTS, UNREAL_HUMAN_TRACKS,
  qpuUnrealHumanHolds, qpuUnrealHumanOf,
} from './human.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal human occupies fourteen parts, eight Epic docs, five methods', () => {
  const h = qpuUnrealHumanOf()
  assert.equal(h.product, 'Unreal human')
  assert.equal(h.kind, 'human')
  assert.equal(h.seat, qpuSeatOf().seat)
  assert.equal(h.figure.seat, 'empty')
  assert.equal(h.editor.seat, 'empty')
  assert.equal(h.parts.length, VE_FACES)
  assert.equal(h.parts.length, UNREAL_PLUGINS.length)
  assert.equal(h.parts[0]!.name, 'MetaHuman')
  assert.equal(h.parts[0]!.plugin, 'Rendering')
  assert.equal(h.census.length, HANDLE_HEXBITS)
  assert.equal(h.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(h.census.map((c) => c.slug), UNREAL_HUMAN_CENSUS.map((c) => c.slug))
  for (const row of h.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(h.methods.length, QPU_POINTS.length)
  assert.deepEqual(h.methods.map((m) => m.name), [...UNREAL_HUMAN_METHODS])
  assert.equal(h.methods[1]!.point, 'GPU')
  assert.equal(h.tracks.length, TETRA)
  assert.deepEqual(h.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(h.tracks.map((t) => t.name), [...UNREAL_HUMAN_TRACKS])
  assert.equal(UNREAL_HUMAN_PARTS.length, VE_FACES)
  assert.equal(new URL(h.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(h.streaming.href).pathname, '/human')
  assert.equal(qpuUnrealHumanHolds(h), true)
})

test('GET /human and /metahuman and MCP qpu_human match; /face/0 stays VE; /speech stays visemes', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/human`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; parts: unknown[]; census: { href: string }[]; figure: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal human')
  assert.equal(body.figure.seat, 'empty')
  assert.equal(body.parts.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/metahuman`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'human')
  const face = await handleQpuFetch(new Request(`https://${QPU_HOST}/face/0`))
  assert.notEqual(face.status, 200)
  const speech = await handleQpuFetch(new Request(`https://${QPU_HOST}/speech`))
  assert.equal(speech.status, 200)
  const viseme = await speech.json() as { kind: string }
  assert.equal(viseme.kind, 'speech')
  const mcp = await qpuMcpCall('qpu_human', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'human')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_metahuman', {}) as { product: string }
  assert.equal(named.product, 'Unreal human')
})
