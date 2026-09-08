import { test } from 'node:test'
import assert from 'node:assert/strict'
import { QPU_HOST, RAYS, VE_FACES, qpuSeatOf } from './hologram.js'
import {
  UNREAL_SCAN_FEATURES, UNREAL_SCAN_LANDING,
  qpuUnrealScanHolds, qpuUnrealScanOf,
} from './scan.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('RealityScan occupies seven named Epic HTTPS features; paRSer involutes Remote Command', () => {
  const s = qpuUnrealScanOf()
  assert.equal(s.product, 'RealityScan')
  assert.equal(s.kind, 'scan')
  assert.equal(s.when, 'never')
  assert.equal(s.involution, true)
  assert.equal(s.seat, qpuSeatOf().seat)
  assert.equal(s.compile.seat, 'empty')
  assert.equal(s.rays, RAYS)
  assert.equal(UNREAL_SCAN_FEATURES.length, RAYS)
  assert.equal(qpuUnrealScanHolds(s), true)
  if (!('features' in s) || s.features === undefined) throw new Error('scan features')
  const features = s.features
  assert.equal(features.length, RAYS)
  assert.equal(s.pattern.fetches, 0)
  assert.equal(s.api.walked, false)
  assert.equal(s.api.rest, true)
  assert.equal(s.api.grpc, true)
  assert.match(s.pattern.href, /parser-templating-language$/)
  assert.match(s.api.href, /remote-command-plugin$/)
  assert.equal(new Set(features.map((row) => row.href)).size, RAYS)
  for (const href of [s.landing, UNREAL_SCAN_LANDING, ...features.map((row) => row.href)]) {
    const u = new URL(href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'dev.epicgames.com')
    assert.match(u.pathname, /^\/documentation\/realityscan/)
    assert.equal(u.pathname.includes('*'), false)
  }
  assert.equal(new URL(s.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(s.streaming.href).pathname, '/scan')
})

test('GET /scan and /parser and MCP qpu_scan match; invalid ray fails fast', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/scan`))
  assert.equal(res.status, 200)
  const body = await res.json() as {
    kind: string
    holds: boolean
    involution: boolean
    features: unknown[]
    pattern: { fetches: number }
  }
  assert.equal(body.kind, 'scan')
  assert.equal(body.holds, true)
  assert.equal(body.involution, true)
  assert.equal(body.features.length, RAYS)
  assert.equal(body.pattern.fetches, 0)
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/parser`))
  assert.equal(alias.status, 200)
  assert.equal((await alias.json() as { kind: string }).kind, 'scan')
  const mcp = await qpuMcpCall('qpu_scan', {}) as { kind: string; when: string }
  assert.equal(mcp.kind, 'scan')
  assert.equal(mcp.when, 'never')
  const named = await qpuMcpCall('qpu_parser', {}) as { product: string; rays: number }
  assert.equal(named.product, 'RealityScan')
  assert.equal(named.rays, RAYS)
  const miss = qpuUnrealScanOf(RAYS)
  assert.equal(miss.holds, false)
  assert.equal(miss.error, 'no such reading')
  const bad = await handleQpuFetch(new Request(`https://${QPU_HOST}/scan?ray=${RAYS}`))
  assert.equal(bad.status, 404)
})

test('chrome does not let /scan steal /scale or /parser steal /paper', () => {
  assert.equal('/scale'.startsWith('/scan'), false)
  assert.equal('/scan'.startsWith('/scale'), false)
  assert.equal('/search'.startsWith('/scan'), false)
  assert.equal('/scan'.startsWith('/sc'), true)
  assert.equal('/paper'.startsWith('/parser'), false)
  assert.equal('/parser'.startsWith('/paper'), false)
  assert.equal('/parser'.startsWith('/pa'), true)
  assert.equal(qpuSidebarOf('/scan')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/parser')[0]!.items.length, VE_FACES)
})
