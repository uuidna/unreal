import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf } from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, UNREAL_STREAMS } from './unreal.js'
import {
  UNREAL_IMAGINE_CENSUS, UNREAL_IMAGINE_FRAMES, UNREAL_IMAGINE_HOST, UNREAL_IMAGINE_METHODS, UNREAL_IMAGINE_TRACKS,
  qpuUnrealImagineHolds, qpuUnrealImagineOf,
} from './imagine.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal imagine occupies fourteen frames, eight imagine.uuidna.com tiles, five methods', () => {
  const i = qpuUnrealImagineOf()
  assert.equal(i.product, 'Unreal imagine')
  assert.equal(i.kind, 'imagine')
  assert.equal(i.seat, qpuSeatOf().seat)
  assert.equal(i.frame.seat, 'empty')
  assert.equal(i.frame.host, UNREAL_IMAGINE_HOST)
  assert.equal(i.frame.host, 'imagine.uuidna.com')
  assert.equal(i.editor.seat, 'empty')
  assert.equal(i.frames.length, VE_FACES)
  assert.equal(i.frames.length, UNREAL_PLUGINS.length)
  assert.equal(i.frames[0]!.name, 'Prompt')
  assert.equal(i.frames[0]!.plugin, 'Rendering')
  assert.equal(i.census.length, HANDLE_HEXBITS)
  assert.equal(i.census.length, UNREAL_FILTERS.length)
  assert.deepEqual(i.census.map((row) => row.slug), UNREAL_IMAGINE_CENSUS.map((row) => row.slug))
  for (const row of i.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'imagine.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(i.methods.length, QPU_POINTS.length)
  assert.deepEqual(i.methods.map((row) => row.name), [...UNREAL_IMAGINE_METHODS])
  assert.equal(i.methods[1]!.point, 'GPU')
  assert.equal(i.tracks.length, TETRA)
  assert.deepEqual(i.tracks.map((t) => t.stream), [...UNREAL_STREAMS])
  assert.deepEqual(i.tracks.map((t) => t.name), [...UNREAL_IMAGINE_TRACKS])
  assert.equal(UNREAL_IMAGINE_FRAMES.length, VE_FACES)
  assert.equal(new URL(i.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(i.streaming.href).pathname, '/imagine')
  assert.equal(qpuUnrealImagineHolds(i), true)
})

test('GET /imagine and /vision and MCP qpu_imagine match; /art /og /cdn stay theirs', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/imagine`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; product: string; frames: unknown[]; census: { href: string }[]; frame: { seat: string; host: string } }
  assert.equal(body.holds, true)
  assert.equal(body.product, 'Unreal imagine')
  assert.equal(body.frame.seat, 'empty')
  assert.equal(body.frame.host, 'imagine.uuidna.com')
  assert.equal(body.frames.length, VE_FACES)
  assert.equal(new URL(body.census[0]!.href).hostname, 'imagine.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/vision`))
  assert.equal(alias.status, 200)
  const same = await alias.json() as { kind: string }
  assert.equal(same.kind, 'imagine')
  const art = await handleQpuFetch(new Request(`https://${QPU_HOST}/art`))
  assert.equal(art.status, 200)
  assert.notEqual((await art.json() as { kind?: string }).kind, 'imagine')
  const og = await handleQpuFetch(new Request(`https://${QPU_HOST}/og`))
  assert.equal(og.status, 200)
  assert.notEqual((await og.json() as { kind?: string }).kind, 'imagine')
  const cdn = await handleQpuFetch(new Request(`https://${QPU_HOST}/cdn`))
  assert.equal(cdn.status, 200)
  assert.notEqual((await cdn.json() as { kind?: string }).kind, 'imagine')
  const mcp = await qpuMcpCall('qpu_imagine', {}) as { kind: string; tracks: unknown[] }
  assert.equal(mcp.kind, 'imagine')
  assert.equal(mcp.tracks.length, TETRA)
  const named = await qpuMcpCall('qpu_vision', {}) as { product: string }
  assert.equal(named.product, 'Unreal imagine')
})
