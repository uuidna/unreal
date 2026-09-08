import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_FONT_CENSUS, UNREAL_FONT_FACES, UNREAL_FONT_METHODS, UNREAL_FONT_TRACKS,
  qpuUnrealFontsHolds, qpuUnrealFontsOf,
} from './fonts.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal fonts occupy fourteen typefaces, eight Epic docs, five methods', () => {
  const f = qpuUnrealFontsOf()
  assert.equal(f.product, 'Unreal fonts')
  assert.equal(f.kind, 'fonts')
  assert.equal(f.seat, qpuSeatOf().seat)
  assert.equal(f.type.seat, 'empty')
  assert.equal(f.editor.seat, 'empty')
  assert.equal(f.typefaces.length, VE_FACES)
  assert.equal(f.typefaces.length, UNREAL_PLUGINS.length)
  assert.equal(f.typefaces[0]!.name, 'Font')
  assert.equal(f.typefaces[0]!.plugin, 'Rendering')
  assert.equal(f.census.length, HANDLE_HEXBITS)
  assert.equal(f.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(f.census.map((row) => row.slug), UNREAL_FONT_CENSUS.map((row) => row.slug))
  for (const row of f.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.pathname, `/documentation/en-us/unreal-engine/${row.slug}`)
  }
  assert.equal(f.methods.length, QPU_POINTS.length)
  assert.deepEqual(f.methods.map((m) => m.name), [...UNREAL_FONT_METHODS])
  assert.equal(f.methods[1]!.point, 'GPU')
  assert.equal(f.tracks.length, TETRA)
  assert.deepEqual(f.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(f.tracks.map((t) => t.name), [...UNREAL_FONT_TRACKS])
  assert.equal(UNREAL_FONT_FACES.length, VE_FACES)
  assert.equal(new URL(f.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(f.streaming.href).pathname, '/fonts')
  assert.equal(qpuUnrealFontsHolds(f), true)
})

test('GET /fonts and /typeface and MCP qpu_fonts match; /art /design /speech stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/fonts`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; typefaces: unknown[]; census: { href: string }[]; type: { seat: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal fonts')
  assert.equal(body.type.seat, 'empty')
  assert.equal(body.typefaces.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'dev.epicgames.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/typeface`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'fonts')
  const art = await handleQpuFetch(new Request(`https://${QPU_HOST}/art`))
  assert.equal(art.status, 200)
  assert.notEqual((await art.json() as { kind?: string }).kind, 'fonts')
  const design = await handleQpuFetch(new Request(`https://${QPU_HOST}/design`))
  assert.equal(design.status, 200)
  assert.notEqual((await design.json() as { kind?: string }).kind, 'fonts')
  const speech = await handleQpuFetch(new Request(`https://${QPU_HOST}/speech`))
  assert.equal(speech.status, 200)
  assert.notEqual((await speech.json() as { kind?: string }).kind, 'fonts')
  const mcp = await qpuMcpCall('qpu_fonts', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'fonts')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_typeface', {}) as { product: string }
  assert.equal(named.product, 'Unreal fonts')
})
