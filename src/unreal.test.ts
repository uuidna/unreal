import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuExperienceHolds, qpuSeatOf } from './hologram.js'
import {
  UNREAL_ENGINE_CENSUS, UNREAL_ENGINE_HOST, UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuFirmwareOf, qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal QPU Engine occupies hologram widths; editor stays empty on engine.uuidna.com', () => {
  const e = qpuUnrealEngineOf()
  assert.equal(e.product, 'Unreal QPU Engine')
  assert.equal(e.kind, 'unreal')
  assert.equal(e.editor.seat, 'empty')
  assert.equal(e.editor.host, UNREAL_ENGINE_HOST)
  assert.equal(e.editor.host, 'engine.uuidna.com')
  assert.equal(e.chip.seat, qpuSeatOf().seat)
  assert.equal(e.firmware.visible, false)
  assert.equal(e.firmware.name, 'vitepress')
  assert.equal(e.streaming.widget, 'WebBrowserWidget')
  assert.equal(e.streaming.name, 'PixelStreaming')
  assert.equal(e.runtime.href, `https://${QPU_HOST}/`)
  assert.equal(new URL(e.streaming.href).hostname, QPU_HOST)
  assert.equal(e.plugins.length, VE_FACES)
  assert.equal(e.plugins.length, UNREAL_PLUGINS.length)
  assert.equal(e.automation.length, HANDLE_HEXBITS)
  assert.deepEqual(e.automation, [...UNREAL_FILTERS])
  assert.equal(e.census.length, HANDLE_HEXBITS)
  assert.deepEqual(e.census.map((row) => row.slug), UNREAL_ENGINE_CENSUS.map((row) => row.slug))
  for (const row of e.census) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'engine.uuidna.com')
    assert.equal(u.pathname, `/${row.slug}`)
  }
  assert.equal(e.play.length, QPU_POINTS.length)
  assert.equal(e.play[0]!.point, 'CPU')
  assert.equal(e.play[1]!.point, 'GPU')
  assert.equal(e.streams.length, TETRA)
  assert.deepEqual(e.streams.map((s) => s.name), [...UNREAL_STREAMS])
  assert.equal(e.experience.involution, true)
  assert.equal(qpuExperienceHolds(), true)
  assert.equal(qpuUnrealEngineHolds(e), true)
  assert.equal(qpuFirmwareOf().visible, false)
})

test('GET /unreal and GET /engine are the same engine; MCP matches; /experience /environment stay theirs', async () => {
  assert.equal('/environment'.startsWith('/engine'), false)
  const unreal = await handleQpuFetch(new Request(`https://${QPU_HOST}/unreal`))
  assert.equal(unreal.status, 200)
  const body = await unreal.json() as { product: string; editor: { seat: string; host: string }; holds: boolean; census: { href: string }[] }
  assert.equal(body.product, 'Unreal QPU Engine')
  assert.equal(body.editor.seat, 'empty')
  assert.equal(body.editor.host, 'engine.uuidna.com')
  assert.equal(body.holds, true)
  assert.equal(new URL(body.census[0]!.href).hostname, 'engine.uuidna.com')
  const engine = await handleQpuFetch(new Request(`https://${QPU_HOST}/engine`))
  assert.equal(engine.status, 200)
  const same = await engine.json() as { product: string; firmware: { visible: boolean }; kind: string }
  assert.equal(same.product, body.product)
  assert.equal(same.kind, 'unreal')
  assert.equal(same.firmware.visible, false)
  const experience = await handleQpuFetch(new Request(`https://${QPU_HOST}/experience`))
  assert.equal(experience.status, 200)
  assert.notEqual((await experience.json() as { kind?: string }).kind, 'unreal')
  const environment = await handleQpuFetch(new Request(`https://${QPU_HOST}/environment`))
  assert.equal(environment.status, 200)
  const mcp = await qpuMcpCall('qpu_unreal', {}) as { kind: string; streaming: { widget: string }; editor: { host: string } }
  assert.equal(mcp.kind, 'unreal')
  assert.equal(mcp.streaming.widget, 'WebBrowserWidget')
  assert.equal(mcp.editor.host, 'engine.uuidna.com')
  const alias = await qpuMcpCall('qpu_engine', {}) as { product: string }
  assert.equal(alias.product, 'Unreal QPU Engine')
})
