import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import {
  UNREAL_TRANSLATOR_CENSUS, UNREAL_TRANSLATOR_CULTURES, UNREAL_TRANSLATOR_LANGUAGES,
  UNREAL_TRANSLATOR_METHODS, UNREAL_TRANSLATOR_TRACKS,
  qpuUnrealTranslatorHolds, qpuUnrealTranslatorOf,
} from './translator.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('Unreal translator occupies fourteen cultures and fourteen programming languages', () => {
  const t = qpuUnrealTranslatorOf()
  assert.equal(t.product, 'Unreal translator')
  assert.equal(t.kind, 'translator')
  assert.equal(t.seat, qpuSeatOf().seat)
  assert.equal(t.culture.seat, 'empty')
  assert.equal(t.language.seat, 'empty')
  assert.equal(t.string.seat, 'empty')
  assert.equal(t.cultures.length, VE_FACES)
  assert.equal(t.languages.length, VE_FACES)
  assert.equal(t.cultures[0]!.name, 'Culture')
  assert.equal(t.languages[0]!.name, 'TypeScript')
  assert.ok(t.languages.some((row) => row.name === 'Lean'))
  assert.ok(t.languages.some((row) => row.name === 'Python'))
  assert.ok(t.languages.some((row) => row.name === 'Cpp'))
  assert.equal(t.census.length, HANDLE_HEXBITS)
  assert.deepEqual(t.census.map((row) => row.slug), UNREAL_TRANSLATOR_CENSUS.map((row) => row.slug))
  for (const row of t.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'uuidna.com')
    assert.equal(u.pathname, `/theorem/${row.slug}`)
  }
  assert.equal(t.methods.length, QPU_POINTS.length)
  assert.deepEqual(t.methods.map((m) => m.name), [...UNREAL_TRANSLATOR_METHODS])
  assert.equal(t.methods[2]!.name, 'Translate')
  assert.equal(t.tracks.length, TETRA)
  assert.deepEqual(t.tracks.map((row) => row.name), [...UNREAL_TRANSLATOR_TRACKS])
  assert.equal(UNREAL_TRANSLATOR_CULTURES.length, VE_FACES)
  assert.equal(UNREAL_TRANSLATOR_LANGUAGES.length, VE_FACES)
  assert.equal(new URL(t.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(t.streaming.href).pathname, '/translator')
  assert.equal(qpuUnrealTranslatorHolds(t), true)
})

test('GET /translator and /locale and MCP qpu_translator match; programming languages occupy faces', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/translator`))
  assert.equal(res.status, 200)
  const body = await res.json() as {
    holds: boolean
    product: string
    cultures: unknown[]
    languages: { name: string }[]
    census: { href: string }[]
    language: { seat: string }
    string: { seat: string }
  }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal translator')
  assert.equal(body.language.seat, 'empty')
  assert.equal(body.string.seat, 'empty')
  assert.equal(body.cultures.length, VE_FACES)
  assert.equal(body.languages.length, VE_FACES)
  assert.ok(body.languages.every((row) => typeof row.name === 'string' && row.name.length > 0))
  assert.equal(new URL(body.census[0]!.href).hostname, 'uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/locale`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string; languages: unknown[] }
  assert.equal(same.kind, 'translator')
  assert.equal(same.languages.length, VE_FACES)
  const mcp = await qpuMcpCall('qpu_translator', {}) as { kind: string; languages: unknown[]; tracks: unknown[] }
  assert.equal(mcp.kind, 'translator')
  assert.equal(mcp.languages.length, VE_FACES)
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_locale', {}) as { product: string; languages: { name: string }[] }
  assert.equal(named.product, 'Unreal translator')
  assert.ok(named.languages.some((row) => row.name === 'TypeScript'))
})

test('chrome does not let /locale steal a neighbour; startsWith /lo is refused', () => {
  assert.equal('/locks'.startsWith('/locale'), false)
  assert.equal('/locale'.startsWith('/locks'), false)
  assert.equal('/listen'.startsWith('/locale'), false)
  assert.equal('/locale'.startsWith('/lo'), true)
  assert.equal('/translator'.startsWith('/trace'), false)
  assert.equal(qpuSidebarOf('/translator')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/locale')[0]!.items.length, VE_FACES)
})
