import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_SPEECH_CENSUS, UNREAL_SPEECH_METHODS, UNREAL_SPEECH_PHONES, UNREAL_SPEECH_TRACKS,
  qpuUnrealSpeechHolds, qpuUnrealSpeechOf,
} from './speech.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal speech occupies fourteen phones, eight Epic docs, five methods', () => {
  const s = qpuUnrealSpeechOf()
  assert.equal(s.product, 'Unreal speech')
  assert.equal(s.kind, 'speech')
  assert.equal(s.seat, qpuSeatOf().seat)
  assert.equal(s.voice.seat, 'empty')
  assert.equal(s.editor.seat, 'empty')
  assert.equal(s.phones.length, VE_FACES)
  assert.equal(s.phones.length, UNREAL_PLUGINS.length)
  assert.equal(s.phones[0]!.name, 'Speech')
  assert.equal(s.phones[0]!.plugin, 'Rendering')
  assert.equal(s.census.length, HANDLE_HEXBITS)
  assert.equal(s.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(s.census.map((c) => c.slug), UNREAL_SPEECH_CENSUS.map((c) => c.slug))
  for (const row of s.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(s.methods.length, QPU_POINTS.length)
  assert.deepEqual(s.methods.map((m) => m.name), [...UNREAL_SPEECH_METHODS])
  assert.equal(s.methods[1]!.point, 'GPU')
  assert.equal(s.tracks.length, TETRA)
  assert.deepEqual(s.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(s.tracks.map((t) => t.name), [...UNREAL_SPEECH_TRACKS])
  assert.equal(UNREAL_SPEECH_PHONES.length, VE_FACES)
  assert.equal(new URL(s.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(s.streaming.href).pathname, '/speech')
  assert.equal(qpuUnrealSpeechHolds(s), true)
})

test('GET /speech and /voice and MCP qpu_speech match; /music and /literature stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/speech`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; phones: unknown[]; census: { href: string }[]; voice: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal speech')
  assert.equal(body.voice.seat, 'empty')
  assert.equal(body.phones.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/voice`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'speech')
  const music = await handleQpuFetch(new Request(`https://${QPU_HOST}/music`))
  assert.equal(music.status, 200)
  const mix = await music.json() as { kind: string }
  assert.equal(mix.kind, 'music')
  const lit = await handleQpuFetch(new Request(`https://${QPU_HOST}/literature`))
  assert.equal(lit.status, 200)
  const book = await lit.json() as { kind: string }
  assert.equal(book.kind, 'literature')
  const mcp = await qpuMcpCall('qpu_speech', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'speech')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_voice', {}) as { product: string }
  assert.equal(named.product, 'Unreal speech')
})
