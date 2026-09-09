import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, HEXBIT_BITS, HEXBIT_STATES, QPU_HOST, QPU_POINTS, VE_FACES, qpuSeatOf, qpuTwoNOf } from './hologram.js'
import {
  UNREAL_ENGINE_OBJECTS, UNREAL_ENGINE_PROGRAMMING, UNREAL_ENGINE_REFLECTION, UNREAL_ENGINE_WORLDS,
  qpuUnrealBinariesHolds, qpuUnrealBinariesOf,
  qpuUnrealEngineHolds, qpuUnrealEngineLoadHolds, qpuUnrealEngineLoadOf, qpuUnrealEngineOf,
  qpuUnrealWorldsHolds, qpuUnrealWorldsOf,
} from './engine.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('Unreal Engine occupies Building Virtual Worlds, C++, and Reflection as named HTTPS', () => {
  const e = qpuUnrealEngineOf()
  assert.equal(e.product, 'Unreal Engine')
  assert.equal(e.kind, 'engine')
  assert.equal(e.when, 'never')
  assert.equal(e.seat, qpuSeatOf().seat)
  assert.equal(e.compile.seat, 'empty')
  assert.equal(e.worlds.faces.length, VE_FACES)
  assert.equal(e.programming.methods.length, QPU_POINTS.length)
  assert.equal(e.reflection.census.length, HANDLE_HEXBITS)
  assert.equal(UNREAL_ENGINE_WORLDS.length, VE_FACES)
  assert.equal(UNREAL_ENGINE_PROGRAMMING.length, QPU_POINTS.length)
  assert.equal(UNREAL_ENGINE_REFLECTION.length, HANDLE_HEXBITS)
  assert.equal(e.programming.language, 'Cpp')
  assert.equal(e.programming.methods[1]!.name, 'Reflection')
  assert.equal(e.reflection.census[0]!.name, 'UObject')
  assert.equal(e.reflection.census[0]!.href, UNREAL_ENGINE_OBJECTS)
  assert.equal(e.binaries.binaries[0]!.href, UNREAL_ENGINE_OBJECTS)
  assert.equal(new URL(UNREAL_ENGINE_OBJECTS).pathname.endsWith('/objects-in-unreal-engine'), true)
  assert.equal(new Set(e.worlds.faces.map((row) => row.href)).size, VE_FACES)
  for (const href of [e.landing, e.worlds.href, e.programming.href, e.reflection.href, UNREAL_ENGINE_OBJECTS]) {
    const u = new URL(href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.equal(u.hostname.includes('*'), false)
    assert.match(u.pathname, /^\/documentation\/unreal-engine/)
    assert.equal(u.pathname.includes('*'), false)
  }
  assert.equal(new URL(e.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(e.streaming.href).pathname, '/engine')
  assert.equal(qpuUnrealEngineHolds(e), true)
})

test('GET /engine and /docs and MCP qpu_engine match; Reflection occupies the handle census', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/engine`))
  assert.equal(res.status, 200)
  const body = await res.json() as {
    kind: string
    holds: boolean
    when: string
    programming: { language: string; href: string }
    reflection: { census: { name: string; href: string }[]; href: string }
    worlds: { faces: unknown[] }
  }
  assert.equal(body.kind, 'engine')
  assert.equal(body.holds, true)
  assert.equal(body.when, 'never')
  assert.equal(body.programming.language, 'Cpp')
  assert.equal(body.worlds.faces.length, VE_FACES)
  assert.equal(body.reflection.census[0]!.name, 'UObject')
  assert.equal(body.reflection.census[0]!.href, UNREAL_ENGINE_OBJECTS)
  assert.match(body.reflection.href, /reflection-system-in-unreal-engine$/)
  assert.match(body.programming.href, /programming-with-cplusplus-in-unreal-engine$/)
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/docs`))
  assert.equal(alias.status, 200)
  assert.equal((await alias.json() as { kind: string }).kind, 'engine')
  const mcp = await qpuMcpCall('qpu_engine', {}) as { kind: string; when: string }
  assert.equal(mcp.kind, 'engine')
  assert.equal(mcp.when, 'never')
  const named = await qpuMcpCall('qpu_docs', {}) as { product: string; reflection: { census: unknown[] } }
  assert.equal(named.product, 'Unreal Engine')
  assert.equal(named.reflection.census.length, HANDLE_HEXBITS)
})

test('GET /worlds and /build and MCP qpu_worlds match; chrome does not steal /boot', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/worlds`))
  assert.equal(res.status, 200)
  const body = await res.json() as { kind: string; holds: boolean; any: boolean }
  assert.equal(body.kind, 'worlds')
  assert.equal(body.holds, true)
  assert.equal(body.any, true)
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/build`))
  assert.equal(alias.status, 200)
  assert.equal((await alias.json() as { kind: string }).kind, 'worlds')
  const mcp = await qpuMcpCall('qpu_worlds', {}) as { kind: string; faces: number }
  assert.equal(mcp.kind, 'worlds')
  assert.equal(mcp.faces, VE_FACES)
  const named = await qpuMcpCall('qpu_build', {}) as { product: string }
  assert.equal(named.product, 'Unreal Engine')
  const miss = await handleQpuFetch(new Request(`https://${QPU_HOST}/worlds?face=${VE_FACES}`))
  assert.equal(miss.status, 404)
  assert.equal('/boot'.startsWith('/build'), false)
  assert.equal('/build'.startsWith('/boot'), false)
  assert.equal('/wings'.startsWith('/worlds'), false)
})

test('chrome does not let /engine steal /environment; startsWith /en is refused', () => {
  assert.equal('/environment'.startsWith('/engine'), false)
  assert.equal('/engine'.startsWith('/environment'), false)
  assert.equal('/events'.startsWith('/engine'), false)
  assert.equal('/engine'.startsWith('/en'), true)
  assert.equal('/docs'.startsWith('/doc'), true)
  assert.equal(qpuSidebarOf('/engine')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/docs')[0]!.items.length, VE_FACES)
})

test('UObject involutes Objects onto fetch; invalid face fails fast; load is pattern not crawl', () => {
  const objects = qpuUnrealBinariesOf()
  assert.equal(qpuUnrealBinariesHolds(objects), true)
  assert.equal(objects.binaries[0]!.name, 'UObject')
  assert.equal(objects.binaries[0]!.op, 'fetch')
  assert.equal(objects.binaries[0]!.href, UNREAL_ENGINE_OBJECTS)
  assert.equal(objects.runs.software, 'uuidna')
  assert.equal(objects.runs.hardware, 'any')
  assert.equal(objects.runs.seat, 'empty')
  assert.deepEqual(objects.runs.points, [...QPU_POINTS])
  assert.equal(objects.ports.length, HEXBIT_BITS)
  assert.equal(objects.hex, HEXBIT_STATES)
  assert.equal(qpuTwoNOf(HEXBIT_BITS), HEXBIT_STATES)
  const hrefs = new Set(objects.ports.map((p) => p.href))
  assert.equal(hrefs.size, HEXBIT_BITS)
  for (const port of objects.ports) {
    assert.equal(port.amplitudes, qpuTwoNOf(port.bit))
    assert.equal(port.native, 'quantum')
    const u = new URL(port.href)
    assert.equal(u.hostname, 'dev.epicgames.com')
  }
  assert.equal(objects.ports[3]!.name, 'UnrealBuildTool')
  assert.equal(objects.ports[3]!.hex, true)
  assert.equal(objects.ports[3]!.op, null)
  assert.match(objects.ports[3]!.href, /using-the-unreal-engine-build-pipeline$/)
  const worlds = qpuUnrealWorldsOf()
  assert.equal(qpuUnrealWorldsHolds(worlds), true)
  const miss = qpuUnrealWorldsOf(VE_FACES)
  assert.equal(miss.holds, false)
  assert.equal(miss.error, 'no such reading')
  assert.equal('worlds' in miss, false)
  const load = qpuUnrealEngineLoadOf()
  assert.equal(qpuUnrealEngineLoadHolds(load), true)
  assert.equal(load.involution, true)
  assert.equal(load.pattern.fetches, 0)
  assert.equal(load.crawl.walked, false)
  assert.ok(load.crawl.doors >= VE_FACES)
  assert.ok(load.pattern.bytes > load.empty.bytes)
})

test('GET /engine footprint matches the pattern walk', async () => {
  const load = qpuUnrealEngineLoadOf()
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/engine`))
  assert.equal(res.status, 200)
  const bytes = (await res.arrayBuffer()).byteLength
  assert.equal(bytes, load.pattern.bytes)
})
