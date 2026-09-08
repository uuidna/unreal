import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_CALC_CENSUS, UNREAL_CALC_HOST, UNREAL_CALC_METHODS, UNREAL_CALC_PADS, UNREAL_CALC_TRACKS,
  qpuUnrealCalcHolds, qpuUnrealCalcOf,
} from './calc.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal calc occupies fourteen pads, eight calc.uuidna.com tiles, five methods', () => {
  const c = qpuUnrealCalcOf()
  assert.equal(c.product, 'Unreal calc')
  assert.equal(c.kind, 'calc')
  assert.equal(c.seat, qpuSeatOf().seat)
  assert.equal(c.pad.seat, 'empty')
  assert.equal(c.pad.host, UNREAL_CALC_HOST)
  assert.equal(c.pad.host, 'calc.uuidna.com')
  assert.equal(c.editor.seat, 'empty')
  assert.equal(c.pads.length, VE_FACES)
  assert.equal(c.pads.length, UNREAL_PLUGINS.length)
  assert.equal(c.pads[0]!.name, 'Calc')
  assert.equal(c.pads[0]!.plugin, 'Rendering')
  assert.equal(c.census.length, HANDLE_HEXBITS)
  assert.equal(c.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(c.census.map((row) => row.slug), UNREAL_CALC_CENSUS.map((row) => row.slug))
  for (const row of c.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'calc.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(c.methods.length, QPU_POINTS.length)
  assert.deepEqual(c.methods.map((m) => m.name), [...UNREAL_CALC_METHODS])
  assert.equal(c.methods[1]!.point, 'GPU')
  assert.equal(c.tracks.length, TETRA)
  assert.deepEqual(c.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(c.tracks.map((t) => t.name), [...UNREAL_CALC_TRACKS])
  assert.equal(UNREAL_CALC_PADS.length, VE_FACES)
  assert.equal(new URL(c.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(c.streaming.href).pathname, '/calc')
  assert.equal(qpuUnrealCalcHolds(c), true)
})

test('GET /calc and /compute and MCP qpu_calc match; /math /metrics /speed stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/calc`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; pads: unknown[]; census: { href: string }[]; pad: { seat: string; host: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal calc')
  assert.equal(body.pad.seat, 'empty')
  assert.equal(body.pad.host, 'calc.uuidna.com')
  assert.equal(body.pads.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'calc.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/compute`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'calc')
  const math = await handleQpuFetch(new Request(`https://${QPU_HOST}/math`))
  assert.equal(math.status, 200)
  assert.notEqual((await math.json() as { kind?: string }).kind, 'calc')
  const metrics = await handleQpuFetch(new Request(`https://${QPU_HOST}/metrics`))
  assert.equal(metrics.status, 200)
  assert.notEqual((await metrics.json() as { kind?: string }).kind, 'calc')
  const speed = await handleQpuFetch(new Request(`https://${QPU_HOST}/speed`))
  assert.equal(speed.status, 200)
  assert.notEqual((await speed.json() as { kind?: string }).kind, 'calc')
  const mcp = await qpuMcpCall('qpu_calc', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'calc')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_compute', {}) as { product: string }
  assert.equal(named.product, 'Unreal calc')
})
