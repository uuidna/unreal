import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_MAIL_BOXES, UNREAL_MAIL_CENSUS, UNREAL_MAIL_HOST, UNREAL_MAIL_METHODS, UNREAL_MAIL_TRACKS,
  qpuUnrealMailHolds, qpuUnrealMailOf,
} from './mail.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('Unreal mail occupies fourteen boxes, eight mail.uuidna.com tiles, five methods', () => {
  const m = qpuUnrealMailOf()
  assert.equal(m.product, 'Unreal mail')
  assert.equal(m.kind, 'mail')
  assert.equal(m.seat, qpuSeatOf().seat)
  assert.equal(m.mailbox.seat, 'empty')
  assert.equal(m.mailbox.host, UNREAL_MAIL_HOST)
  assert.equal(m.mailbox.host, 'mail.uuidna.com')
  assert.equal(m.editor.seat, 'empty')
  assert.equal(m.boxes.length, VE_FACES)
  assert.equal(m.boxes.length, UNREAL_PLUGINS.length)
  assert.equal(m.boxes[0]!.name, 'Mailbox')
  assert.equal(m.boxes[0]!.plugin, 'Rendering')
  assert.equal(m.census.length, HANDLE_HEXBITS)
  assert.equal(m.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(m.census.map((row) => row.slug), UNREAL_MAIL_CENSUS.map((row) => row.slug))
  for (const row of m.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'mail.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(m.methods.length, QPU_POINTS.length)
  assert.deepEqual(m.methods.map((row) => row.name), [...UNREAL_MAIL_METHODS])
  assert.equal(m.methods[1]!.point, 'GPU')
  assert.equal(m.tracks.length, TETRA)
  assert.deepEqual(m.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(m.tracks.map((t) => t.name), [...UNREAL_MAIL_TRACKS])
  assert.equal(UNREAL_MAIL_BOXES.length, VE_FACES)
  assert.equal(new URL(m.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(m.streaming.href).pathname, '/mail')
  assert.equal(qpuUnrealMailHolds(m), true)
})

test('GET /mail and /post and MCP qpu_mail match; /message /chat /manual stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/mail`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; boxes: unknown[]; census: { href: string }[]; mailbox: { seat: string; host: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal mail')
  assert.equal(body.mailbox.seat, 'empty')
  assert.equal(body.mailbox.host, 'mail.uuidna.com')
  assert.equal(body.boxes.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'mail.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/post`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'mail')
  const message = await handleQpuFetch(new Request(`https://${QPU_HOST}/message`))
  assert.equal(message.status, 200)
  assert.notEqual((await message.json() as { kind?: string }).kind, 'mail')
  const chat = await handleQpuFetch(new Request(`https://${QPU_HOST}/chat`))
  assert.equal(chat.status, 200)
  assert.notEqual((await chat.json() as { kind?: string }).kind, 'mail')
  assert.equal(qpuSidebarOf('/manual')[0]!.text, 'Paper')
  assert.notEqual(qpuSidebarOf('/mail')[0]!.text, 'Paper')
  const mcp = await qpuMcpCall('qpu_mail', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'mail')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_post', {}) as { product: string }
  assert.equal(named.product, 'Unreal mail')
})
