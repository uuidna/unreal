import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_AXIOM_CENSUS, UNREAL_AXIOM_FACES, UNREAL_AXIOM_METHODS, UNREAL_AXIOM_TRACKS,
  qpuUnrealAxiomsHolds, qpuUnrealAxiomsOf,
} from './axioms.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal axioms occupy fourteen .lean wings, eight live uuidna.com/lean tiles, five methods', () => {
  const a = qpuUnrealAxiomsOf()
  assert.equal(a.product, 'Unreal axioms')
  assert.equal(a.kind, 'axioms')
  assert.equal(a.seat, qpuSeatOf().seat)
  assert.equal(a.axiom.seat, 'empty')
  assert.equal(a.editor.seat, 'empty')
  assert.equal(a.faces.length, VE_FACES)
  assert.equal(a.faces.length, UNREAL_PLUGINS.length)
  assert.equal(a.faces[0]!.name, 'Alignment.lean')
  assert.equal(a.faces[0]!.plugin, 'Rendering')
  assert.equal(a.census.length, HANDLE_HEXBITS)
  assert.equal(a.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(a.census.map((c) => c.slug), UNREAL_AXIOM_CENSUS.map((c) => c.slug))
  for (const row of a.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'uuidna.com')
    assert.equal(u.pathname, `/lean/${row.slug}`)
  }
  assert.equal(a.methods.length, QPU_POINTS.length)
  assert.deepEqual(a.methods.map((m) => m.name), [...UNREAL_AXIOM_METHODS])
  assert.equal(a.methods[1]!.point, 'GPU')
  assert.equal(a.tracks.length, TETRA)
  assert.deepEqual(a.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(a.tracks.map((t) => t.name), [...UNREAL_AXIOM_TRACKS])
  assert.equal(UNREAL_AXIOM_FACES.length, VE_FACES)
  assert.ok(UNREAL_AXIOM_FACES.every((f) => f.endsWith('.lean')))
  assert.equal(new URL(a.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(a.streaming.href).pathname, '/axioms')
  assert.equal(qpuUnrealAxiomsHolds(a), true)
})

test('GET /axioms and /wings and MCP qpu_axioms match; /standing stays the file census', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/axioms`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; faces: unknown[]; census: { href: string }[]; axiom: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal axioms')
  assert.equal(body.axiom.seat, 'empty')
  assert.equal(body.faces.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/wings`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'axioms')
  const standing = await handleQpuFetch(new Request(`https://${QPU_HOST}/standing`))
  assert.equal(standing.status, 200)
  const files = await standing.json() as { files: string[] }
  assert.ok(files.files.includes('Qpu.lean'))
  const mcp = await qpuMcpCall('qpu_axioms', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'axioms')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_wings', {}) as { product: string }
  assert.equal(named.product, 'Unreal axioms')
})
