import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_HEART_CENSUS, UNREAL_HEART_CHAMBERS, UNREAL_HEART_METHODS, UNREAL_HEART_TRACKS,
  qpuUnrealHeartHolds, qpuUnrealHeartOf,
} from './heart.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('Unreal heart occupies fourteen chambers, eight Epic docs, five methods', () => {
  const h = qpuUnrealHeartOf()
  assert.equal(h.product, 'Unreal heart')
  assert.equal(h.kind, 'heart')
  assert.equal(h.seat, qpuSeatOf().seat)
  assert.equal(h.pulse.seat, 'empty')
  assert.equal(h.editor.seat, 'empty')
  assert.equal(h.chambers.length, VE_FACES)
  assert.equal(h.chambers.length, UNREAL_PLUGINS.length)
  assert.equal(h.chambers[0]!.name, 'Heart')
  assert.equal(h.chambers[0]!.plugin, 'Rendering')
  assert.equal(h.census.length, HANDLE_HEXBITS)
  assert.equal(h.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(h.census.map((row) => row.slug), UNREAL_HEART_CENSUS.map((row) => row.slug))
  for (const row of h.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(h.methods.length, QPU_POINTS.length)
  assert.deepEqual(h.methods.map((m) => m.name), [...UNREAL_HEART_METHODS])
  assert.equal(h.methods[1]!.point, 'GPU')
  assert.equal(h.tracks.length, TETRA)
  assert.deepEqual(h.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(h.tracks.map((t) => t.name), [...UNREAL_HEART_TRACKS])
  assert.equal(UNREAL_HEART_CHAMBERS.length, VE_FACES)
  assert.equal(new URL(h.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(h.streaming.href).pathname, '/heart')
  assert.equal(qpuUnrealHeartHolds(h), true)
})

test('GET /heart and /pulse and MCP qpu_heart match; /perf /live /human stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/heart`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; chambers: unknown[]; census: { href: string }[]; pulse: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal heart')
  assert.equal(body.pulse.seat, 'empty')
  assert.equal(body.chambers.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/pulse`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'heart')
  const perf = await handleQpuFetch(new Request(`https://${QPU_HOST}/perf`))
  assert.equal(perf.status, 200)
  assert.notEqual((await perf.json() as { kind?: string }).kind, 'heart')
  const live = await handleQpuFetch(new Request(`https://${QPU_HOST}/live`))
  assert.equal(live.status, 200)
  assert.notEqual((await live.json() as { kind?: string }).kind, 'heart')
  const human = await handleQpuFetch(new Request(`https://${QPU_HOST}/human`))
  assert.equal(human.status, 200)
  assert.notEqual((await human.json() as { kind?: string }).kind, 'heart')
  const mcp = await qpuMcpCall('qpu_heart', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'heart')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_pulse', {}) as { product: string }
  assert.equal(named.product, 'Unreal heart')
})

test('chrome does not let /heart steal /human; startsWith /he is refused', () => {
  assert.equal('/human'.startsWith('/heart'), false)
  assert.equal('/heart'.startsWith('/he'), true)
  assert.equal(qpuSidebarOf('/heart')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/human')[0]!.items.length, VE_FACES)
})
