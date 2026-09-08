import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_RADIO_BANDS, UNREAL_RADIO_CENSUS, UNREAL_RADIO_HOST, UNREAL_RADIO_METHODS, UNREAL_RADIO_TRACKS,
  qpuUnrealRadioHolds, qpuUnrealRadioOf,
} from './radio.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal radio occupies fourteen bands, eight radio.uuidna.com tiles, five methods', () => {
  const r = qpuUnrealRadioOf()
  assert.equal(r.product, 'Unreal radio')
  assert.equal(r.kind, 'radio')
  assert.equal(r.seat, qpuSeatOf().seat)
  assert.equal(r.tuner.seat, 'empty')
  assert.equal(r.tuner.host, UNREAL_RADIO_HOST)
  assert.equal(r.tuner.host, 'radio.uuidna.com')
  assert.equal(r.editor.seat, 'empty')
  assert.equal(r.bands.length, VE_FACES)
  assert.equal(r.bands.length, UNREAL_PLUGINS.length)
  assert.equal(r.bands[0]!.name, 'Radio')
  assert.equal(r.bands[0]!.plugin, 'Rendering')
  assert.equal(r.census.length, HANDLE_HEXBITS)
  assert.equal(r.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(r.census.map((row) => row.slug), UNREAL_RADIO_CENSUS.map((row) => row.slug))
  for (const row of r.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'radio.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(r.methods.length, QPU_POINTS.length)
  assert.deepEqual(r.methods.map((m) => m.name), [...UNREAL_RADIO_METHODS])
  assert.equal(r.methods[1]!.point, 'GPU')
  assert.equal(r.tracks.length, TETRA)
  assert.deepEqual(r.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(r.tracks.map((t) => t.name), [...UNREAL_RADIO_TRACKS])
  assert.equal(UNREAL_RADIO_BANDS.length, VE_FACES)
  assert.equal(new URL(r.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(r.streaming.href).pathname, '/radio')
  assert.equal(qpuUnrealRadioHolds(r), true)
})

test('GET /radio and /broadcast and MCP qpu_radio match; /music /speech /chat stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/radio`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; bands: unknown[]; census: { href: string }[]; tuner: { seat: string; host: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal radio')
  assert.equal(body.tuner.seat, 'empty')
  assert.equal(body.tuner.host, 'radio.uuidna.com')
  assert.equal(body.bands.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'radio.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/broadcast`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'radio')
  const music = await handleQpuFetch(new Request(`https://${QPU_HOST}/music`))
  assert.equal(music.status, 200)
  assert.notEqual((await music.json() as { kind?: string }).kind, 'radio')
  const speech = await handleQpuFetch(new Request(`https://${QPU_HOST}/speech`))
  assert.equal(speech.status, 200)
  assert.notEqual((await speech.json() as { kind?: string }).kind, 'radio')
  const chat = await handleQpuFetch(new Request(`https://${QPU_HOST}/chat`))
  assert.equal(chat.status, 200)
  assert.notEqual((await chat.json() as { kind?: string }).kind, 'radio')
  const mcp = await qpuMcpCall('qpu_radio', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'radio')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_broadcast', {}) as { product: string }
  assert.equal(named.product, 'Unreal radio')
})
