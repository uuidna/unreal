import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_LOCALE_CENSUS, UNREAL_LOCALE_METHODS, UNREAL_LOCALE_TAGS, UNREAL_LOCALE_TRACKS,
  qpuUnrealLocalesHolds, qpuUnrealLocalesOf,
} from './locales.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal locales occupy fourteen tags, eight CLDR docs, five methods', () => {
  const l = qpuUnrealLocalesOf()
  assert.equal(l.product, 'Unreal locales')
  assert.equal(l.kind, 'locales')
  assert.equal(l.seat, qpuSeatOf().seat)
  assert.equal(l.catalog.seat, 'empty')
  assert.equal(l.editor.seat, 'empty')
  assert.equal(l.tags.length, VE_FACES)
  assert.equal(l.tags.length, UNREAL_PLUGINS.length)
  assert.equal(l.tags[0]!.name, 'Language')
  assert.equal(l.tags[0]!.plugin, 'Rendering')
  assert.equal(l.census.length, HANDLE_HEXBITS)
  assert.equal(l.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(l.census.map((c) => c.slug), UNREAL_LOCALE_CENSUS.map((c) => c.slug))
  for (const row of l.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'cldr.unicode.org')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(l.methods.length, QPU_POINTS.length)
  assert.deepEqual(l.methods.map((m) => m.name), [...UNREAL_LOCALE_METHODS])
  assert.equal(l.methods[1]!.point, 'GPU')
  assert.equal(l.tracks.length, TETRA)
  assert.deepEqual(l.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(l.tracks.map((t) => t.name), [...UNREAL_LOCALE_TRACKS])
  assert.equal(UNREAL_LOCALE_TAGS.length, VE_FACES)
  assert.equal(new URL(l.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(l.streaming.href).pathname, '/locales')
  assert.equal(qpuUnrealLocalesHolds(l), true)
})

test('GET /locales and /i18n and MCP qpu_locales match; /translator and /locale stay dashboard', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/locales`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; tags: unknown[]; census: { href: string }[]; catalog: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal locales')
  assert.equal(body.catalog.seat, 'empty')
  assert.equal(body.tags.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'cldr.unicode.org')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/i18n`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'locales')
  const translator = await handleQpuFetch(new Request(`https://${QPU_HOST}/translator`))
  assert.equal(translator.status, 200)
  assert.equal((await translator.json() as { kind?: string }).kind, 'translator')
  const locale = await handleQpuFetch(new Request(`https://${QPU_HOST}/locale`))
  assert.equal(locale.status, 200)
  assert.equal((await locale.json() as { kind?: string }).kind, 'translator')
  const mcp = await qpuMcpCall('qpu_locales', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'locales')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_i18n', {}) as { product: string }
  assert.equal(named.product, 'Unreal locales')
})
