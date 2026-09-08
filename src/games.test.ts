import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_GAME_CENSUS, UNREAL_GAME_METHODS, UNREAL_GAME_TITLES, UNREAL_GAME_TRACKS,
  qpuUnrealGamesHolds, qpuUnrealGamesOf,
} from './games.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('Unreal games occupy fourteen titles, eight Epic docs, five methods', () => {
  const g = qpuUnrealGamesOf()
  assert.equal(g.product, 'Unreal games')
  assert.equal(g.kind, 'games')
  assert.equal(g.seat, qpuSeatOf().seat)
  assert.equal(g.title.seat, 'empty')
  assert.equal(g.editor.seat, 'empty')
  assert.equal(g.titles.length, VE_FACES)
  assert.equal(g.titles.length, UNREAL_PLUGINS.length)
  assert.equal(g.titles[0]!.name, 'Game')
  assert.equal(g.titles[0]!.plugin, 'Rendering')
  assert.equal(g.census.length, HANDLE_HEXBITS)
  assert.equal(g.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(g.census.map((row) => row.slug), UNREAL_GAME_CENSUS.map((row) => row.slug))
  for (const row of g.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(g.methods.length, QPU_POINTS.length)
  assert.deepEqual(g.methods.map((m) => m.name), [...UNREAL_GAME_METHODS])
  assert.equal(g.methods[1]!.point, 'GPU')
  assert.equal(g.tracks.length, TETRA)
  assert.deepEqual(g.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(g.tracks.map((t) => t.name), [...UNREAL_GAME_TRACKS])
  assert.equal(UNREAL_GAME_TITLES.length, VE_FACES)
  assert.equal(new URL(g.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(g.streaming.href).pathname, '/games')
  assert.equal(qpuUnrealGamesHolds(g), true)
})

test('GET /games and /titles and MCP qpu_games match; /apps /battle /player stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/games`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; titles: unknown[]; census: { href: string }[]; title: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal games')
  assert.equal(body.title.seat, 'empty')
  assert.equal(body.titles.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/titles`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'games')
  const apps = await handleQpuFetch(new Request(`https://${QPU_HOST}/apps`))
  assert.equal(apps.status, 200)
  assert.notEqual((await apps.json() as { kind?: string }).kind, 'games')
  const battle = await handleQpuFetch(new Request(`https://${QPU_HOST}/battle`))
  assert.equal(battle.status, 200)
  assert.notEqual((await battle.json() as { kind?: string }).kind, 'games')
  const player = await handleQpuFetch(new Request(`https://${QPU_HOST}/player`))
  assert.equal(player.status, 200)
  assert.notEqual((await player.json() as { kind?: string }).kind, 'games')
  const mcp = await qpuMcpCall('qpu_games', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'games')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_titles', {}) as { product: string }
  assert.equal(named.product, 'Unreal games')
})

test('chrome does not let /games steal /player or /battle; /titles does not steal /theorems', () => {
  assert.equal('/player'.startsWith('/games'), false)
  assert.equal('/battle'.startsWith('/games'), false)
  assert.equal('/theorems'.startsWith('/titles'), false)
  assert.equal(qpuSidebarOf('/games')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/apps')[0]!.items.length, VE_FACES)
})
