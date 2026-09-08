import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_MUSIC_CENSUS, UNREAL_MUSIC_GRAPHS, UNREAL_MUSIC_METHODS, UNREAL_MUSIC_TRACKS,
  qpuUnrealMusicHolds, qpuUnrealMusicOf,
} from './music.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal music occupies fourteen graphs, eight Epic docs, five methods', () => {
  const m = qpuUnrealMusicOf()
  assert.equal(m.product, 'Unreal music')
  assert.equal(m.kind, 'music')
  assert.equal(m.seat, qpuSeatOf().seat)
  assert.equal(m.score.seat, 'empty')
  assert.equal(m.editor.seat, 'empty')
  assert.equal(m.graphs.length, VE_FACES)
  assert.equal(m.graphs.length, UNREAL_PLUGINS.length)
  assert.equal(m.graphs[0]!.name, 'MetaSound')
  assert.equal(m.graphs[0]!.plugin, 'Rendering')
  assert.equal(m.census.length, HANDLE_HEXBITS)
  assert.equal(m.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(m.census.map((c) => c.slug), UNREAL_MUSIC_CENSUS.map((c) => c.slug))
  for (const row of m.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(m.methods.length, QPU_POINTS.length)
  assert.deepEqual(m.methods.map((row) => row.name), [...UNREAL_MUSIC_METHODS])
  assert.equal(m.methods[1]!.point, 'GPU')
  assert.equal(m.tracks.length, TETRA)
  assert.deepEqual(m.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(m.tracks.map((t) => t.name), [...UNREAL_MUSIC_TRACKS])
  assert.equal(UNREAL_MUSIC_GRAPHS.length, VE_FACES)
  assert.equal(new URL(m.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(m.streaming.href).pathname, '/music')
  assert.equal(qpuUnrealMusicHolds(m), true)
})

test('GET /music and /audio and MCP qpu_music match', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/music`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; graphs: unknown[]; census: { href: string }[]; score: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal music')
  assert.equal(body.score.seat, 'empty')
  assert.equal(body.graphs.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/audio`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'music')
  const mcp = await qpuMcpCall('qpu_music', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'music')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_audio', {}) as { product: string }
  assert.equal(named.product, 'Unreal music')
})
