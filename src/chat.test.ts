import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_CHAT_CENSUS, UNREAL_CHAT_HOST, UNREAL_CHAT_METHODS, UNREAL_CHAT_ROOMS, UNREAL_CHAT_TRACKS,
  qpuUnrealChatHolds, qpuUnrealChatOf,
} from './chat.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal chat occupies fourteen rooms, eight chat.uuidna.com tiles, five methods', () => {
  const c = qpuUnrealChatOf()
  assert.equal(c.product, 'Unreal chat')
  assert.equal(c.kind, 'chat')
  assert.equal(c.seat, qpuSeatOf().seat)
  assert.equal(c.room.seat, 'empty')
  assert.equal(c.room.host, UNREAL_CHAT_HOST)
  assert.equal(c.room.host, 'chat.uuidna.com')
  assert.equal(c.editor.seat, 'empty')
  assert.equal(c.rooms.length, VE_FACES)
  assert.equal(c.rooms.length, UNREAL_PLUGINS.length)
  assert.equal(c.rooms[0]!.name, 'Room')
  assert.equal(c.rooms[0]!.plugin, 'Rendering')
  assert.equal(c.census.length, HANDLE_HEXBITS)
  assert.equal(c.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(c.census.map((row) => row.slug), UNREAL_CHAT_CENSUS.map((row) => row.slug))
  for (const row of c.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'chat.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(c.methods.length, QPU_POINTS.length)
  assert.deepEqual(c.methods.map((m) => m.name), [...UNREAL_CHAT_METHODS])
  assert.equal(c.methods[1]!.point, 'GPU')
  assert.equal(c.tracks.length, TETRA)
  assert.deepEqual(c.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(c.tracks.map((t) => t.name), [...UNREAL_CHAT_TRACKS])
  assert.equal(UNREAL_CHAT_ROOMS.length, VE_FACES)
  assert.equal(new URL(c.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(c.streaming.href).pathname, '/chat')
  assert.equal(qpuUnrealChatHolds(c), true)
})

test('GET /chat and /room and MCP qpu_chat match; /message /mcp /events stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/chat`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; rooms: unknown[]; census: { href: string }[]; room: { seat: string; host: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal chat')
  assert.equal(body.room.seat, 'empty')
  assert.equal(body.room.host, 'chat.uuidna.com')
  assert.equal(body.rooms.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'chat.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/room`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'chat')
  const message = await handleQpuFetch(new Request(`https://${QPU_HOST}/message`))
  assert.equal(message.status, 200)
  assert.notEqual((await message.json() as { kind?: string }).kind, 'chat')
  const mcp = await handleQpuFetch(new Request(`https://${QPU_HOST}/mcp`))
  assert.equal(mcp.status, 200)
  assert.notEqual((await mcp.json() as { kind?: string }).kind, 'chat')
  const events = await handleQpuFetch(new Request(`https://${QPU_HOST}/events`))
  assert.equal(events.status, 200)
  assert.notEqual((await events.json() as { kind?: string }).kind, 'chat')
  const named = await qpuMcpCall('qpu_chat', {}) as { kind: string; tracks: unknown[] }
  assert.equal(named.kind, 'chat')
  assert.equal(named.tracks.length, TETRA)
  const room = await qpuMcpCall('qpu_room', {}) as { product: string }
  assert.equal(room.product, 'Unreal chat')
})
