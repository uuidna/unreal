import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_THEOREM_CENSUS, UNREAL_THEOREM_FACES, UNREAL_THEOREM_METHODS, UNREAL_THEOREM_TRACKS,
  qpuUnrealTheoremsHolds, qpuUnrealTheoremsOf,
} from './theorems.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal theorems occupy fourteen sealed keys, eight live uuidna.com tiles, five methods', () => {
  const t = qpuUnrealTheoremsOf()
  assert.equal(t.product, 'Unreal theorems')
  assert.equal(t.kind, 'theorems')
  assert.equal(t.seat, qpuSeatOf().seat)
  assert.equal(t.mint.seat, 'empty')
  assert.equal(t.editor.seat, 'empty')
  assert.equal(t.faces.length, VE_FACES)
  assert.equal(t.faces.length, UNREAL_PLUGINS.length)
  assert.equal(t.faces[0]!.name, 've_fourteen_faces')
  assert.equal(t.faces[0]!.plugin, 'Rendering')
  assert.equal(t.census.length, HANDLE_HEXBITS)
  assert.equal(t.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(t.census.map((c) => c.slug), UNREAL_THEOREM_CENSUS.map((c) => c.slug))
  for (const row of t.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'uuidna.com')
    assert.equal(u.pathname, `/theorem/${row.slug}`)
  }
  assert.equal(t.methods.length, QPU_POINTS.length)
  assert.deepEqual(t.methods.map((m) => m.name), [...UNREAL_THEOREM_METHODS])
  assert.equal(t.methods[1]!.point, 'GPU')
  assert.equal(t.tracks.length, TETRA)
  assert.deepEqual(t.tracks.map((row) => row.stream), [...UNREAL_STREAMS])
  assert.deepEqual(t.tracks.map((row) => row.name), [...UNREAL_THEOREM_TRACKS])
  assert.equal(UNREAL_THEOREM_FACES.length, VE_FACES)
  assert.equal(new URL(t.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(t.streaming.href).pathname, '/theorems')
  assert.equal(qpuUnrealTheoremsHolds(t), true)
})

test('GET /theorems and /cited and MCP qpu_theorems match; /standing stays the file census', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/theorems`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; faces: unknown[]; census: { href: string }[]; mint: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal theorems')
  assert.equal(body.mint.seat, 'empty')
  assert.equal(body.faces.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/cited`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'theorems')
  const standing = await handleQpuFetch(new Request(`https://${QPU_HOST}/standing`))
  assert.equal(standing.status, 200)
  const files = await standing.json() as { files: string[] }
  assert.ok(files.files.includes('Qpu.lean'))
  const mcp = await qpuMcpCall('qpu_theorems', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'theorems')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_cited', {}) as { product: string }
  assert.equal(named.product, 'Unreal theorems')
})
