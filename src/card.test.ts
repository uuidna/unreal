import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_CARD_CENSUS, UNREAL_CARD_METHODS, UNREAL_CARD_RANKS, UNREAL_CARD_TRACKS,
  qpuUnrealCardHolds, qpuUnrealCardOf,
} from './card.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal card occupies fourteen ranks, eight Epic docs, five methods', () => {
  const c = qpuUnrealCardOf()
  assert.equal(c.product, 'Unreal card')
  assert.equal(c.kind, 'card')
  assert.equal(c.seat, qpuSeatOf().seat)
  assert.equal(c.deck.seat, 'empty')
  assert.equal(c.editor.seat, 'empty')
  assert.equal(c.ranks.length, VE_FACES)
  assert.equal(c.ranks.length, UNREAL_PLUGINS.length)
  assert.equal(c.ranks[0]!.name, 'Card')
  assert.equal(c.ranks[0]!.plugin, 'Rendering')
  assert.equal(c.census.length, HANDLE_HEXBITS)
  assert.equal(c.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(c.census.map((row) => row.slug), UNREAL_CARD_CENSUS.map((row) => row.slug))
  for (const row of c.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(c.methods.length, QPU_POINTS.length)
  assert.deepEqual(c.methods.map((m) => m.name), [...UNREAL_CARD_METHODS])
  assert.equal(c.methods[1]!.point, 'GPU')
  assert.equal(c.tracks.length, TETRA)
  assert.deepEqual(c.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(c.tracks.map((t) => t.name), [...UNREAL_CARD_TRACKS])
  assert.equal(UNREAL_CARD_RANKS.length, VE_FACES)
  assert.equal(new URL(c.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(c.streaming.href).pathname, '/card')
  assert.equal(qpuUnrealCardHolds(c), true)
})

test('GET /card and /deck and MCP qpu_card match; /og /design /chess stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/card`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; ranks: unknown[]; census: { href: string }[]; deck: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal card')
  assert.equal(body.deck.seat, 'empty')
  assert.equal(body.ranks.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/deck`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'card')
  const og = await handleQpuFetch(new Request(`https://${QPU_HOST}/og`))
  assert.equal(og.status, 200)
  assert.notEqual((await og.json() as { kind?: string }).kind, 'card')
  const design = await handleQpuFetch(new Request(`https://${QPU_HOST}/design`))
  assert.equal(design.status, 200)
  assert.notEqual((await design.json() as { kind?: string }).kind, 'card')
  const chess = await handleQpuFetch(new Request(`https://${QPU_HOST}/chess`))
  assert.equal(chess.status, 200)
  assert.notEqual((await chess.json() as { kind?: string }).kind, 'card')
  const mcp = await qpuMcpCall('qpu_card', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'card')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_deck', {}) as { product: string }
  assert.equal(named.product, 'Unreal card')
})
