import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_MESSAGE_CENSUS, UNREAL_MESSAGE_ENVELOPES, UNREAL_MESSAGE_METHODS, UNREAL_MESSAGE_TRACKS,
  qpuUnrealMessageHolds, qpuUnrealMessageOf,
} from './message.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal message occupies fourteen envelopes, eight Epic docs, five methods', () => {
  const m = qpuUnrealMessageOf()
  assert.equal(m.product, 'Unreal message')
  assert.equal(m.kind, 'message')
  assert.equal(m.seat, qpuSeatOf().seat)
  assert.equal(m.inbox.seat, 'empty')
  assert.equal(m.editor.seat, 'empty')
  assert.equal(m.envelopes.length, VE_FACES)
  assert.equal(m.envelopes.length, UNREAL_PLUGINS.length)
  assert.equal(m.envelopes[0]!.name, 'Bus')
  assert.equal(m.envelopes[0]!.plugin, 'Rendering')
  assert.equal(m.census.length, HANDLE_HEXBITS)
  assert.equal(m.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(m.census.map((c) => c.slug), UNREAL_MESSAGE_CENSUS.map((c) => c.slug))
  for (const row of m.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(m.methods.length, QPU_POINTS.length)
  assert.deepEqual(m.methods.map((row) => row.name), [...UNREAL_MESSAGE_METHODS])
  assert.equal(m.methods[1]!.point, 'GPU')
  assert.equal(m.tracks.length, TETRA)
  assert.deepEqual(m.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(m.tracks.map((t) => t.name), [...UNREAL_MESSAGE_TRACKS])
  assert.equal(UNREAL_MESSAGE_ENVELOPES.length, VE_FACES)
  assert.equal(new URL(m.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(m.streaming.href).pathname, '/message')
  assert.equal(qpuUnrealMessageHolds(m), true)
})

test('GET /message and /bus and MCP qpu_message match; /events /mcp /speech stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/message`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; envelopes: unknown[]; census: { href: string }[]; inbox: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal message')
  assert.equal(body.inbox.seat, 'empty')
  assert.equal(body.envelopes.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/bus`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'message')
  const events = await handleQpuFetch(new Request(`https://${QPU_HOST}/events`))
  assert.equal(events.status, 200)
  assert.notEqual((await events.json() as { kind?: string }).kind, 'message')
  const mcpDoor = await handleQpuFetch(new Request(`https://${QPU_HOST}/mcp`))
  assert.notEqual((await mcpDoor.json() as { kind?: string }).kind, 'message')
  const speech = await handleQpuFetch(new Request(`https://${QPU_HOST}/speech`))
  assert.equal(speech.status, 200)
  assert.notEqual((await speech.json() as { kind?: string }).kind, 'message')
  const mcp = await qpuMcpCall('qpu_message', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'message')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_bus', {}) as { product: string }
  assert.equal(named.product, 'Unreal message')
})
