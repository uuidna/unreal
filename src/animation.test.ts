import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_ANIMATION_CENSUS, UNREAL_ANIMATION_CLIPS, UNREAL_ANIMATION_METHODS, UNREAL_ANIMATION_TRACKS,
  qpuUnrealAnimationHolds, qpuUnrealAnimationOf,
} from './animation.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal animation occupies fourteen clips, eight Epic docs, five methods', () => {
  const a = qpuUnrealAnimationOf()
  assert.equal(a.product, 'Unreal animation')
  assert.equal(a.kind, 'animation')
  assert.equal(a.seat, qpuSeatOf().seat)
  assert.equal(a.clip.seat, 'empty')
  assert.equal(a.editor.seat, 'empty')
  assert.equal(a.clips.length, VE_FACES)
  assert.equal(a.clips.length, UNREAL_PLUGINS.length)
  assert.equal(a.clips[0]!.name, 'Sequence')
  assert.equal(a.clips[0]!.plugin, 'Rendering')
  assert.equal(a.census.length, HANDLE_HEXBITS)
  assert.equal(a.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(a.census.map((c) => c.slug), UNREAL_ANIMATION_CENSUS.map((c) => c.slug))
  for (const row of a.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(a.methods.length, QPU_POINTS.length)
  assert.deepEqual(a.methods.map((m) => m.name), [...UNREAL_ANIMATION_METHODS])
  assert.equal(a.methods[1]!.point, 'GPU')
  assert.equal(a.tracks.length, TETRA)
  assert.deepEqual(a.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(a.tracks.map((t) => t.name), [...UNREAL_ANIMATION_TRACKS])
  assert.equal(UNREAL_ANIMATION_CLIPS.length, VE_FACES)
  assert.equal(new URL(a.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(a.streaming.href).pathname, '/animation')
  assert.equal(qpuUnrealAnimationHolds(a), true)
})

test('GET /animation and /anim and MCP qpu_animation match; /graph /human /speech stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/animation`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; clips: unknown[]; census: { href: string }[]; clip: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal animation')
  assert.equal(body.clip.seat, 'empty')
  assert.equal(body.clips.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/anim`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'animation')
  const graph = await handleQpuFetch(new Request(`https://${QPU_HOST}/graph`))
  assert.equal(graph.status, 200)
  assert.notEqual((await graph.json() as { kind?: string }).kind, 'animation')
  const human = await handleQpuFetch(new Request(`https://${QPU_HOST}/human`))
  assert.equal(human.status, 200)
  assert.notEqual((await human.json() as { kind?: string }).kind, 'animation')
  const speech = await handleQpuFetch(new Request(`https://${QPU_HOST}/speech`))
  assert.equal(speech.status, 200)
  assert.notEqual((await speech.json() as { kind?: string }).kind, 'animation')
  const mcp = await qpuMcpCall('qpu_animation', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'animation')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_anim', {}) as { product: string }
  assert.equal(named.product, 'Unreal animation')
})
