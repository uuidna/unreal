import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_LIFE_CENSUS, UNREAL_LIFE_CREATURES, UNREAL_LIFE_HOST, UNREAL_LIFE_METHODS, UNREAL_LIFE_TRACKS,
  qpuUnrealLifeHolds, qpuUnrealLifeOf,
} from './life.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal life occupies fourteen creatures, eight life.uuidna.com tiles, five methods', () => {
  const l = qpuUnrealLifeOf()
  assert.equal(l.product, 'Unreal life')
  assert.equal(l.kind, 'life')
  assert.equal(l.seat, qpuSeatOf().seat)
  assert.equal(l.creature.seat, 'empty')
  assert.equal(l.creature.host, UNREAL_LIFE_HOST)
  assert.equal(l.creature.host, 'life.uuidna.com')
  assert.equal(l.editor.seat, 'empty')
  assert.equal(l.creatures.length, VE_FACES)
  assert.equal(l.creatures.length, UNREAL_PLUGINS.length)
  assert.equal(l.creatures[0]!.name, 'Life')
  assert.equal(l.creatures[0]!.plugin, 'Rendering')
  assert.equal(l.census.length, HANDLE_HEXBITS)
  assert.equal(l.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(l.census.map((row) => row.slug), UNREAL_LIFE_CENSUS.map((row) => row.slug))
  for (const row of l.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'life.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(l.methods.length, QPU_POINTS.length)
  assert.deepEqual(l.methods.map((m) => m.name), [...UNREAL_LIFE_METHODS])
  assert.equal(l.methods[1]!.point, 'GPU')
  assert.equal(l.tracks.length, TETRA)
  assert.deepEqual(l.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(l.tracks.map((t) => t.name), [...UNREAL_LIFE_TRACKS])
  assert.equal(UNREAL_LIFE_CREATURES.length, VE_FACES)
  assert.equal(new URL(l.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(l.streaming.href).pathname, '/life')
  assert.equal(qpuUnrealLifeHolds(l), true)
})

test('GET /life and /creature and MCP qpu_life match; /live /human /player stay theirs', async () => {
  assert.equal('/lives'.startsWith('/live'), true)
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/life`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; creatures: unknown[]; census: { href: string }[]; creature: { seat: string; host: string }; kind: string }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal life')
  assert.equal(body.kind, 'life')
  assert.equal(body.creature.seat, 'empty')
  assert.equal(body.creature.host, 'life.uuidna.com')
  assert.equal(body.creatures.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'life.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/creature`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'life')
  const live = await handleQpuFetch(new Request(`https://${QPU_HOST}/live`))
  assert.equal(live.status, 200)
  assert.notEqual((await live.json() as { kind?: string }).kind, 'life')
  const human = await handleQpuFetch(new Request(`https://${QPU_HOST}/human`))
  assert.equal(human.status, 200)
  assert.notEqual((await human.json() as { kind?: string }).kind, 'life')
  const player = await handleQpuFetch(new Request(`https://${QPU_HOST}/player`))
  assert.equal(player.status, 200)
  assert.notEqual((await player.json() as { kind?: string }).kind, 'life')
  const mcp = await qpuMcpCall('qpu_life', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'life')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_creature', {}) as { product: string }
  assert.equal(named.product, 'Unreal life')
})
