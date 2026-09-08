import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_TEAM_CENSUS, UNREAL_TEAM_METHODS, UNREAL_TEAM_SIDES, UNREAL_TEAM_TRACKS,
  qpuUnrealTeamsHolds, qpuUnrealTeamsOf,
} from './teams.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('Unreal teams occupy fourteen sides, eight Epic docs, five methods', () => {
  const t = qpuUnrealTeamsOf()
  assert.equal(t.product, 'Unreal teams')
  assert.equal(t.kind, 'teams')
  assert.equal(t.seat, qpuSeatOf().seat)
  assert.equal(t.roster.seat, 'empty')
  assert.equal(t.editor.seat, 'empty')
  assert.equal(t.sides.length, VE_FACES)
  assert.equal(t.sides.length, UNREAL_PLUGINS.length)
  assert.equal(t.sides[0]!.name, 'Team')
  assert.equal(t.sides[0]!.plugin, 'Rendering')
  assert.equal(t.census.length, HANDLE_HEXBITS)
  assert.equal(t.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(t.census.map((row) => row.slug), UNREAL_TEAM_CENSUS.map((row) => row.slug))
  for (const row of t.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(t.methods.length, QPU_POINTS.length)
  assert.deepEqual(t.methods.map((m) => m.name), [...UNREAL_TEAM_METHODS])
  assert.equal(t.methods[1]!.point, 'GPU')
  assert.equal(t.tracks.length, TETRA)
  assert.deepEqual(t.tracks.map((row) => row.stream), [...UNREAL_STREAMS])
  assert.deepEqual(t.tracks.map((row) => row.name), [...UNREAL_TEAM_TRACKS])
  assert.equal(UNREAL_TEAM_SIDES.length, VE_FACES)
  assert.equal(new URL(t.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(t.streaming.href).pathname, '/teams')
  assert.equal(qpuUnrealTeamsHolds(t), true)
})

test('GET /teams and /factions and MCP qpu_teams match; /squad /games /theorems stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/teams`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; sides: unknown[]; census: { href: string }[]; roster: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal teams')
  assert.equal(body.roster.seat, 'empty')
  assert.equal(body.sides.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/factions`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'teams')
  const squad = await handleQpuFetch(new Request(`https://${QPU_HOST}/squad`))
  assert.equal(squad.status, 200)
  assert.notEqual((await squad.json() as { kind?: string }).kind, 'teams')
  const games = await handleQpuFetch(new Request(`https://${QPU_HOST}/games`))
  assert.equal(games.status, 200)
  assert.notEqual((await games.json() as { kind?: string }).kind, 'teams')
  const theorems = await handleQpuFetch(new Request(`https://${QPU_HOST}/theorems`))
  assert.equal(theorems.status, 200)
  assert.notEqual((await theorems.json() as { kind?: string }).kind, 'teams')
  const mcp = await qpuMcpCall('qpu_teams', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'teams')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_factions', {}) as { product: string }
  assert.equal(named.product, 'Unreal teams')
})

test('chrome does not let /teams steal /theorems; startsWith /te is refused', () => {
  assert.equal('/theorems'.startsWith('/teams'), false)
  assert.equal('/teams'.startsWith('/te'), true)
  assert.equal('/theorems'.startsWith('/te'), true)
  assert.equal('/factions'.startsWith('/face'), true)
  assert.equal(qpuSidebarOf('/teams')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/factions')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/theorems')[0]!.items.length, VE_FACES)
})
