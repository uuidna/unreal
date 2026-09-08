import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_ACADEMY_CERTIFICATES, UNREAL_ACADEMY_COURSES, UNREAL_ACADEMY_METHODS, UNREAL_ACADEMY_TRACKS,
  qpuUnrealAcademyHolds, qpuUnrealAcademyOf,
} from './academy.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal Academy occupies fourteen plugin courses, eight certificates, five methods', () => {
  const a = qpuUnrealAcademyOf()
  assert.equal(a.product, 'Unreal Academy')
  assert.equal(a.kind, 'academy')
  assert.equal(a.seat, qpuSeatOf().seat)
  assert.equal(a.pupil.seat, 'empty')
  assert.equal(a.editor.seat, 'empty')
  assert.equal(a.courses.length, VE_FACES)
  assert.equal(a.courses.length, UNREAL_PLUGINS.length)
  assert.equal(a.courses[0]!.name, 'Lighting')
  assert.equal(a.courses[0]!.plugin, 'Rendering')
  assert.equal(a.certificates.length, HANDLE_HEXBITS)
  assert.equal(a.certificates.length, UNREAL_FILTERS.length)
  assert.deepEqual(a.certificates.map((c) => c.slug), UNREAL_ACADEMY_CERTIFICATES.map((c) => c.slug))
  for (const row of a.certificates) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'academy.unrealengine.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(a.methods.length, QPU_POINTS.length)
  assert.deepEqual(a.methods.map((m) => m.name), [...UNREAL_ACADEMY_METHODS])
  assert.equal(a.methods[1]!.point, 'GPU')
  assert.equal(a.tracks.length, TETRA)
  assert.deepEqual(a.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(a.tracks.map((t) => t.name), [...UNREAL_ACADEMY_TRACKS])
  assert.equal(UNREAL_ACADEMY_COURSES.length, VE_FACES)
  assert.equal(new URL(a.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(a.streaming.href).pathname, '/academy')
  assert.equal(qpuUnrealAcademyHolds(a), true)
})

test('GET /academy and /school and MCP qpu_academy match', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/academy`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; courses: unknown[]; certificates: { href: string }[]; pupil: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal Academy')
  assert.equal(body.pupil.seat, 'empty')
  assert.equal(body.courses.length, VE_FACES)
  assert.equal(new URL(body.certificates[0]!.href).hostname, 'academy.unrealengine.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/school`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'academy')
  const mcp = await qpuMcpCall('qpu_academy', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'academy')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_school', {}) as { product: string }
  assert.equal(named.product, 'Unreal Academy')
})
