import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_RESEARCH_CENSUS, UNREAL_RESEARCH_HOST, UNREAL_RESEARCH_LABS, UNREAL_RESEARCH_METHODS, UNREAL_RESEARCH_TRACKS,
  qpuUnrealResearchHolds, qpuUnrealResearchOf,
} from './research.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal research occupies fourteen labs, eight research.uuidna.com tiles, five methods', () => {
  const r = qpuUnrealResearchOf()
  assert.equal(r.product, 'Unreal research')
  assert.equal(r.kind, 'research')
  assert.equal(r.seat, qpuSeatOf().seat)
  assert.equal(r.lab.seat, 'empty')
  assert.equal(r.lab.host, UNREAL_RESEARCH_HOST)
  assert.equal(r.lab.host, 'research.uuidna.com')
  assert.equal(r.editor.seat, 'empty')
  assert.equal(r.labs.length, VE_FACES)
  assert.equal(r.labs.length, UNREAL_PLUGINS.length)
  assert.equal(r.labs[0]!.name, 'Research')
  assert.equal(r.labs[0]!.plugin, 'Rendering')
  assert.equal(r.census.length, HANDLE_HEXBITS)
  assert.equal(r.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(r.census.map((row) => row.slug), UNREAL_RESEARCH_CENSUS.map((row) => row.slug))
  for (const row of r.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'research.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(r.methods.length, QPU_POINTS.length)
  assert.deepEqual(r.methods.map((m) => m.name), [...UNREAL_RESEARCH_METHODS])
  assert.equal(r.methods[1]!.point, 'GPU')
  assert.equal(r.tracks.length, TETRA)
  assert.deepEqual(r.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(r.tracks.map((t) => t.name), [...UNREAL_RESEARCH_TRACKS])
  assert.equal(UNREAL_RESEARCH_LABS.length, VE_FACES)
  assert.equal(new URL(r.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(r.streaming.href).pathname, '/research')
  assert.equal(qpuUnrealResearchHolds(r), true)
})

test('GET /research and /lab and MCP qpu_research match; /paper /theorems /academy stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/research`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; labs: unknown[]; census: { href: string }[]; lab: { seat: string; host: string }; kind: string }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal research')
  assert.equal(body.kind, 'research')
  assert.equal(body.lab.seat, 'empty')
  assert.equal(body.lab.host, 'research.uuidna.com')
  assert.equal(body.labs.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'research.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/lab`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'research')
  const paper = await handleQpuFetch(new Request(`https://${QPU_HOST}/paper`))
  assert.equal(paper.status, 200)
  assert.notEqual((await paper.json() as { kind?: string }).kind, 'research')
  const theorems = await handleQpuFetch(new Request(`https://${QPU_HOST}/theorems`))
  assert.equal(theorems.status, 200)
  assert.notEqual((await theorems.json() as { kind?: string }).kind, 'research')
  const academy = await handleQpuFetch(new Request(`https://${QPU_HOST}/academy`))
  assert.equal(academy.status, 200)
  assert.notEqual((await academy.json() as { kind?: string }).kind, 'research')
  const mcp = await qpuMcpCall('qpu_research', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'research')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_lab', {}) as { product: string }
  assert.equal(named.product, 'Unreal research')
})
