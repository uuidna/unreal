import { test } from 'node:test'
import assert from 'node:assert/strict'
import { BASE, COINS, QPU_HOST, QPU_HUE_STEP, QPU_POINTS, SEAL_TEN, TRINITY, VE_FACES, qpuSeatOf } from './hologram.js'
import { qpuUnrealTradingHolds, qpuUnrealTradingHueOf, qpuUnrealTradingOf } from './trading.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'
import { QPU_LIVE_MS } from './live.js'

test('trading occupies fourteen fused books; quotes empty; HTML at trading.uuidna.com', () => {
  const t = qpuUnrealTradingOf()
  assert.equal(t.product, 'QPU trading')
  assert.equal(t.kind, 'trading')
  assert.equal(t.when, 'never')
  assert.equal(t.seat, qpuSeatOf().seat)
  assert.equal(t.quotes.seat, 'empty')
  assert.equal(t.crawl, false)
  assert.equal(t.fetches, 0)
  assert.equal(t.compiled, true)
  assert.equal(t.qpu, true)
  assert.equal(t.manual, false)
  assert.equal(t.find.at, 'once')
  assert.equal(t.instruments.length, t.find.instruments)
  assert.equal(t.portals.length, VE_FACES)
  assert.equal(t.books.length, VE_FACES)
  assert.equal(t.strategies.length, VE_FACES)
  assert.equal(t.publications.host, 'trading.uuidna.com')
  assert.equal(t.inner.host, 'qpu.uuidna.com')
  assert.equal(t.law.quotes, false)
  assert.equal(t.law.secrets, false)
  assert.equal(new Set(t.books.map((b) => b.face)).size, VE_FACES)
  for (const book of t.books) {
    assert.equal(book.quotes, false)
    assert.equal(book.merge, true)
    assert.ok(book.count > 0)
    assert.equal(book.hue.dims, TRINITY)
  }
  assert.equal(new URL(t.streaming.href).hostname, QPU_HOST)
  assert.equal(new URL(t.streaming.href).pathname, '/trading')
  assert.equal(new URL(t.publications.href).hostname, 'trading.uuidna.com')
  assert.equal(new URL(t.inner.href).pathname, '/train')
  assert.equal(qpuUnrealTradingHolds(t), true)
})

test('applying each strategy changes 3d hue; involution is max profit not max pain', async () => {
  const t = qpuUnrealTradingOf()
  assert.equal(t.profit.max, true)
  assert.equal(t.profit.assumes, false)
  assert.equal(t.pain.max, false)
  assert.equal(t.heart.responds, true)
  assert.equal(t.heart.plane, 5)
  assert.equal(t.timeframe.smallest, 1)
  assert.equal(t.timeframe.n, 0)
  assert.equal(t.timeframe.liveMs, QPU_LIVE_MS)
  assert.equal(t.timeframe.confirm, true)
  assert.equal(t.food.inner, 24)
  assert.equal(t.food.outer, 64)
  assert.equal(t.cycles.math, 'uuidna')
  assert.equal(t.cycles.sun.rotor, 'CPU')
  assert.equal(t.cycles.moon.rotor, 'GPU')
  assert.equal(t.cycles.sun.spin, 1)
  assert.equal(t.cycles.moon.spin, -1)
  assert.equal(t.cycles.moon.period, COINS * VE_FACES)
  assert.deepEqual(t.cycles.calendar.seal, [...SEAL_TEN])
  assert.equal(t.cycles.calendar.events.length, VE_FACES)
  assert.equal(t.cycles.calendar.k, 0)
  assert.equal(t.cycles.fetches, 0)
  assert.equal(t.hue.step, QPU_HUE_STEP)
  const planes = new Set<number>()
  for (let face = 0; face < VE_FACES; face++) {
    const applied = qpuUnrealTradingOf(face)
    if ('error' in applied) {
      assert.equal(applied.holds, false)
      throw new Error('qpu bypass')
    }
    assert.equal(applied.holds, true)
    assert.equal(applied.qpu, true)
    assert.equal(applied.manual, false)
    assert.equal(applied.applied?.face, face)
    assert.equal(applied.applied?.title, t.strategies[face]!.title)
    const hue = qpuUnrealTradingHueOf(face)
    assert.equal(applied.hue.deg, hue.deg)
    assert.equal(applied.hue.dims, TRINITY)
    assert.equal(applied.hue.hsl.h, hue.deg)
    assert.equal(applied.hue.point, QPU_POINTS[face % QPU_POINTS.length])
    planes.add(hue.plane)
    const mcp = await qpuMcpCall('qpu_trading', { face }) as { hue: { deg: number }; profit: { max: boolean } }
    assert.equal(mcp.hue.deg, hue.deg)
    assert.equal(mcp.profit.max, true)
  }
  assert.equal(planes.size, BASE)
  assert.notEqual(qpuUnrealTradingHueOf(0).deg, qpuUnrealTradingHueOf(1).deg)
  const miss = qpuUnrealTradingOf(VE_FACES)
  assert.equal(miss.holds, false)
  assert.equal('books' in miss, false)
  const bad = await handleQpuFetch(new Request(`https://${QPU_HOST}/trading?face=${VE_FACES}`))
  assert.equal(bad.status, 404)
})

test('GET /trading and /leap and MCP qpu_trading match', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/trading`))
  assert.equal(res.status, 200)
  const body = await res.json() as {
    kind: string
    holds: boolean
    when: string
    books: unknown[]
    profit: { max: boolean; assumes: boolean }
    publications: { host: string }
  }
  assert.equal(body.kind, 'trading')
  assert.equal(body.holds, true)
  assert.equal(body.when, 'never')
  assert.equal(body.books.length, VE_FACES)
  assert.equal(body.profit.max, true)
  assert.equal(body.profit.assumes, false)
  assert.equal(body.publications.host, 'trading.uuidna.com')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/leap`))
  assert.equal(alias.status, 200)
  assert.equal((await alias.json() as { kind: string }).kind, 'trading')
  const mcp = await qpuMcpCall('qpu_trading', {}) as { kind: string; when: string; fetches: number }
  assert.equal(mcp.kind, 'trading')
  assert.equal(mcp.when, 'never')
  assert.equal(mcp.fetches, 0)
  const named = await qpuMcpCall('qpu_leap', {}) as { product: string; books: unknown[] }
  assert.equal(named.product, 'QPU trading')
  assert.equal(named.books.length, VE_FACES)
})

test('chrome does not let /trading steal /translator; startsWith /tra is refused', () => {
  assert.equal('/translator'.startsWith('/trading'), false)
  assert.equal('/trading'.startsWith('/translator'), false)
  assert.equal('/trading'.startsWith('/tra'), true)
  assert.equal('/translator'.startsWith('/tra'), true)
  assert.equal('/leap'.startsWith('/le'), true)
  assert.equal(qpuSidebarOf('/trading')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/leap')[0]!.items.length, VE_FACES)
})

test('no QPU bypass: constructor GET and MCP stay qpu; translator is not trading', async () => {
  const t = qpuUnrealTradingOf()
  assert.equal(t.qpu, true)
  assert.equal(t.manual, false)
  assert.equal(t.find.at, 'once')
  assert.equal(qpuUnrealTradingHolds(t), true)
  const get = await handleQpuFetch(new Request(`https://${QPU_HOST}/trading`))
  const body = await get.json() as { qpu: boolean; manual: boolean; kind: string }
  assert.equal(body.kind, 'trading')
  assert.equal(body.qpu, true)
  assert.equal(body.manual, false)
  const mcp = await qpuMcpCall('qpu_trading', {}) as { qpu: boolean; manual: boolean }
  assert.equal(mcp.qpu, true)
  assert.equal(mcp.manual, false)
  const trans = await handleQpuFetch(new Request(`https://${QPU_HOST}/translator`))
  assert.equal((await trans.json() as { kind: string }).kind, 'translator')
})
