// edge — THE QPU WORKER. JSON readings and Payload UI hologram at https://unreal.uuidna.com
//
// Same doors, two readings: Accept text/html → site; otherwise JSON.
// Nav / sidebar / search are computed upon request. Seat stays empty.
import { QPU_HOST, VE_FACES, qpuChipOf, qpuGatewaysHolds, qpuGatewaysOf, qpuHologramOf, qpuMachineOf, qpuSeatOf, qpuSuperpositionsOf, qpuWidthOf } from './hologram.js'
import { inspectTlsRequest } from '@uuidna/lean'
import { qpuUnrealEventsOf } from './events.js'
import { qpuUnrealLiveOf } from './live.js'
import { qpuUnrealExperienceOf } from './experience.js'
import { qpuUnrealBootOf } from './boot.js'
import { qpuStandingOf, qpuUnrealStandingOf } from './standing.js'
import { qpuUnrealTranslatorOf } from './translator.js'
import { qpuUnrealEngineOf, qpuUnrealWorldsOf } from './engine.js'
import { qpuUnrealScanOf } from './scan.js'
import { qpuUnrealTradingOf } from './trading.js'
import { HARDWARE_HOST, qpuUnrealHardwareOf } from './hardware.js'
import { qpuUnrealTheoremsOf } from './theorems.js'
import { qpuUnrealCernOf } from './cern.js'
import { qpuUnrealAxiomsOf } from './axioms.js'
import { qpuUnrealSolutionsOf } from './solutions.js'
import { qpuUnrealModelsOf } from './models.js'
import { qpuUnrealCodecOf } from './codec.js'
import { qpuUnrealIntrudersOf } from './intruders.js'
import { qpuWidgetsOf } from './widgets.js'
import { qpuChromeOf, qpuNavOf, qpuSearchOf, qpuSidebarOf } from './chrome.js'
import { qpuCompareHolds, qpuCompareOf } from './metrics.js'
import { qpuDiscoveryOf } from './discovery.js'
import { handleQpuMcpRpc, qpuMcpDiscoveryOf } from './mcp-rpc.js'
import { qpuRobotsTxtOf, qpuRoutesOf, qpuSitemapXmlOf } from './seo.js'
import { qpuProvidersOf, qpuRecognizeOf, qpuSolidsOf } from './bindings/index.js'
import { handleQpuSse, handleQpuWebSocket, qpuPeersOf, qpuScaleOf } from './scale.js'
import { qpuFractalOf } from './fractal.js'
import { qpuOgOf, qpuOgSvgOf } from './og.js'
import type { QpuEnv } from './bindings/env.js'

const cors = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, OPTIONS',
  'access-control-allow-headers': 'content-type',
}

const json = (obj: unknown, status = 200): Response =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', ...cors },
  })

const text = (body: string, type: string): Response =>
  new Response(body, { status: 200, headers: { 'content-type': type, ...cors } })

export type { QpuEnv } from './bindings/env.js'

export const QPU_JSON_DOORS = ['/seat', '/width', '/hologram', '/chip', '/merkaba', '/metrics', '/bindings', '/.well-known/qpu.json'] as const

const QPU_GET_HINT = '/ /seat /width /hologram /chip /merkaba /metrics /speed /fractal /scale /og /og.svg /live /now /experience /involution /events /listen /boot /netboot /standing /census /theorems /cited /cern /lhc /axioms /wings /solutions /drift /models /intelligence /codec /pack /intruders /guard /translator /locale /engine /docs /worlds /build /scan /parser /trading /leap /hardware /capacity /widgets /nav /sidebar /search /superpositions /gateways /face/0 /bindings /environment /mcp /sse /ws /peers /providers /paper /manual /author'

const wantsHtml = (request: Request): boolean =>
  (request.headers.get('accept') || '').includes('text/html')

let payloadCacheCounter = 0
let payloadCacheEpoch = 'payload-ui-v1'
let payloadCacheRefreshedAt = ''

export const qpuPayloadCacheOf = () => ({
  firmware: 'payload-ui' as const,
  epoch: payloadCacheEpoch,
  refreshedAt: payloadCacheRefreshedAt || null,
})

export const bumpPayloadCacheEpoch = (source = 'payload-hook', now = Date.now()) => {
  payloadCacheCounter += 1
  payloadCacheEpoch = `payload-ui-${payloadCacheCounter}-${now.toString(36)}`
  payloadCacheRefreshedAt = new Date(now).toISOString()
  return {
    epoch: payloadCacheEpoch,
    refreshedAt: payloadCacheRefreshedAt,
    source,
  }
}

async function assetsOf(env: QpuEnv | undefined, request: Request): Promise<Response | null> {
  if (!env?.ASSETS) return null
  const asset = await env.ASSETS.fetch(request)
  const headers = new Headers(asset.headers)
  const path = new URL(request.url).pathname
  if (/^\/assets\/.+\.[A-Za-z0-9_-]{6,}\.(js|css|woff2?)$/.test(path))
    headers.set('cache-control', 'public, max-age=31536000, immutable')
  headers.set('x-qpu-frontend', 'payload-ui')
  headers.set('x-qpu-payload-cache', 'hit')
  headers.set('x-qpu-payload-cache-epoch', payloadCacheEpoch)
  headers.set('access-control-allow-origin', '*')
  return new Response(asset.body, { status: asset.status, headers })
}

export { qpuDiscoveryOf } from './discovery.js'

/** handleQpuFetch(request, env?) → JSON reading or Payload UI hologram. Workers-safe. */
export async function handleQpuFetch(request: Request, env?: QpuEnv): Promise<Response> {
  const url = new URL(request.url)
  const host = url.hostname.toLowerCase()
  if (url.protocol === 'http:' || host.startsWith('www.')) {
    const dest = new URL(url)
    dest.protocol = 'https:'
    dest.hostname = host.startsWith('www.') ? host.slice(4) : host
    return Response.redirect(dest.toString(), 301)
  }
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors })

  const tls = inspectTlsRequest(request)
  if (tls.weak) {
    console.warn(JSON.stringify({ event: 'cnsa2.weak_tls_detected', tlsVersion: tls.tlsVersion, tlsCipher: tls.tlsCipher, path: url.pathname }))
    if (env?.ENFORCE_TLS_13 === '1') {
      return new Response(JSON.stringify({ error: 'TLS 1.3 required (CNSA 2.0)', tlsVersion: tls.tlsVersion, required: 'TLSv1.3' }), {
        status: 426,
        headers: { 'content-type': 'application/json; charset=utf-8', upgrade: 'TLS/1.3', ...cors },
      })
    }
  }

  const html = wantsHtml(request)
  const upgrade = (request.headers.get('upgrade') || '').toLowerCase()
  if (upgrade === 'websocket' || url.pathname === '/ws') {
    if (upgrade === 'websocket') return handleQpuWebSocket(request, env)
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json({ may: true, websocket: `${url.origin}/ws`, scale: qpuScaleOf(env) })
  }

  if (url.pathname === '/.well-known/mcp.json') return json(qpuMcpDiscoveryOf(url.origin))
  if (url.pathname === '/mcp') {
    if (request.method === 'GET') {
      if (html) { const a = await assetsOf(env, request); if (a) return a }
      return json(qpuMcpDiscoveryOf(url.origin))
    }
    if (request.method !== 'POST')
      return json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'POST a JSON-RPC message to /mcp (or GET for discovery)' } }, 405)
    let msg: unknown
    try { msg = await request.json() } catch {
      return json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'parse error' } }, 400)
    }
    if (Array.isArray(msg)) {
      const out = (await Promise.all(msg.map((m) => handleQpuMcpRpc(m as never, env)))).filter(Boolean)
      return json(out)
    }
    const out = await handleQpuMcpRpc(msg as never, env)
    if (out === null) return new Response(null, { status: 202, headers: cors })
    return json(out)
  }

  if (url.pathname === '/api/cache/refresh') {
    if (request.method !== 'POST')
      return json({ ok: false, error: 'POST to refresh Payload UI cache epoch' }, 405)
    const expected = (env as Record<string, unknown> | undefined)?.PAYLOAD_CACHE_HOOK_SECRET
    if (typeof expected === 'string' && expected.length > 0) {
      const provided = request.headers.get('x-payload-hook-secret')
      const auth = request.headers.get('authorization')
      if (provided !== expected && auth !== `Bearer ${expected}`)
        return json({ ok: false, error: 'unauthorized payload cache refresh hook' }, 401)
    }
    let body: { source?: string; collection?: string } = {}
    try {
      const textBody = await request.text()
      if (textBody.trim()) body = JSON.parse(textBody) as { source?: string; collection?: string }
    } catch {
      body = {}
    }
    const state = bumpPayloadCacheEpoch(body.source || body.collection || 'payload-hook')
    return new Response(JSON.stringify({ ok: true, ...state }), {
      status: 200,
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
        'x-qpu-frontend': 'payload-ui',
        'x-qpu-payload-cache': 'refreshed',
        'x-qpu-payload-cache-epoch': state.epoch,
        ...cors,
      },
    })
  }
  if (url.pathname === '/api/cache/epoch' && request.method === 'GET') {
    return new Response(JSON.stringify(qpuPayloadCacheOf()), {
      status: 200,
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
        'x-qpu-frontend': 'payload-ui',
        'x-qpu-payload-cache-epoch': payloadCacheEpoch,
        ...cors,
      },
    })
  }

  if (request.method !== 'GET')
    return json({ error: `GET a reading — ${QPU_GET_HINT}` }, 405)

  if (host === HARDWARE_HOST) {
    const door = url.pathname === '/' || url.pathname === '' || url.pathname === '/hardware' || url.pathname === '/capacity'
    if (!door) return json({ error: 'no such reading' }, 404)
    if (html) {
      const dest = new URL(request.url)
      dest.pathname = '/hardware'
      const a = await assetsOf(env, new Request(dest, request))
      if (a) return a
    }
    return json(qpuUnrealHardwareOf())
  }

  if (url.pathname === '/og.svg')
    return new Response(qpuOgSvgOf(), {
      status: 200,
      headers: { 'content-type': 'image/svg+xml; charset=utf-8', 'cache-control': 'public, max-age=3600', ...cors },
    })
  if (url.pathname === '/og') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const { svg: _svg, ...og } = qpuOgOf()
    return json(og)
  }

  if (url.pathname === '/sitemap.xml') return text(qpuSitemapXmlOf(), 'application/xml; charset=utf-8')
  if (url.pathname === '/robots.txt') return text(qpuRobotsTxtOf(), 'text/plain; charset=utf-8')

  if (url.pathname === '/.well-known/qpu.json')
    return json({ ...qpuDiscoveryOf(url.origin), environment: qpuRecognizeOf(env) })
  if (url.pathname === '/nav') return json({ nav: qpuNavOf(), direction: qpuChromeOf('/').direction })
  if (url.pathname === '/sidebar') return json({ path: url.searchParams.get('path') || '/', sidebar: qpuSidebarOf(url.searchParams.get('path') || '/') })
  if (url.pathname === '/search') {
    return json(qpuSearchOf(url.searchParams.get('q') || '', {
      site: url.searchParams.get('site') || undefined,
      kind: url.searchParams.get('kind') || undefined,
    }))
  }
  if (url.pathname === '/superpositions')
    return json({ veFaces: qpuHologramOf().veFaces, superpositions: qpuSuperpositionsOf() })
  if (url.pathname === '/gateways') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const gateways = qpuGatewaysOf()
    return json({ neighbours: gateways.length, gateways, holds: qpuGatewaysHolds(gateways) })
  }
  if (url.pathname === '/sse') return handleQpuSse(env)
  if (url.pathname === '/widgets') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const at = Number(url.searchParams.get('at'))
    return json(qpuWidgetsOf(at === at && at >= 0 ? at : Date.now()))
  }
  if (url.pathname === '/live' || url.pathname === '/now') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const at = Number(url.searchParams.get('at'))
    return json(qpuUnrealLiveOf(at === at && at >= 0 ? at : Date.now()))
  }
  if (url.pathname === '/experience' || url.pathname === '/involution') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealExperienceOf())
  }
  if (url.pathname === '/events' || url.pathname === '/listen') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealEventsOf())
  }
  if (url.pathname === '/boot' || url.pathname === '/netboot') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealBootOf())
  }
  if (url.pathname === '/standing' || url.pathname === '/census') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const file = url.searchParams.get('file') || undefined
    const roleRaw = url.searchParams.get('role')
    const role = roleRaw === 'is' || roleRaw === 'can' || roleRaw === 'may' ? roleRaw : undefined
    if (file || role) return json(qpuStandingOf({ file, role }))
    return json(qpuUnrealStandingOf())
  }
  if (url.pathname === '/translator' || url.pathname === '/locale') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealTranslatorOf())
  }
  if (url.pathname === '/engine' || url.pathname === '/docs') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealEngineOf())
  }
  if (url.pathname === '/worlds' || url.pathname === '/build') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const raw = url.searchParams.get('face')
    if (raw !== null && raw !== '') {
      const face = Number(raw)
      const reading = qpuUnrealWorldsOf(face)
      if (!reading.holds) return json(reading, 404)
      return json(reading)
    }
    return json(qpuUnrealWorldsOf())
  }
  if (url.pathname === '/scan' || url.pathname === '/parser') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const raw = url.searchParams.get('ray')
    if (raw !== null && raw !== '') {
      const ray = Number(raw)
      const reading = qpuUnrealScanOf(ray)
      if (!reading.holds) return json(reading, 404)
      return json(reading)
    }
    return json(qpuUnrealScanOf())
  }
  if (url.pathname === '/trading' || url.pathname === '/leap') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const raw = url.searchParams.get('face')
    if (raw !== null && raw !== '') {
      const face = Number(raw)
      const reading = qpuUnrealTradingOf(face)
      if (!reading.holds) return json(reading, 404)
      return json(reading)
    }
    return json(qpuUnrealTradingOf())
  }
  if (url.pathname === '/hardware' || url.pathname === '/capacity') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealHardwareOf())
  }
  if (url.pathname === '/theorems' || url.pathname === '/cited') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealTheoremsOf())
  }
  if (url.pathname === '/cern' || url.pathname === '/lhc') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const raw = url.searchParams.get('face')
    if (raw !== null && raw !== '') {
      const reading = qpuUnrealCernOf(Number(raw))
      if ('error' in reading || !reading.holds) return json(reading, 404)
      return json(reading)
    }
    return json(qpuUnrealCernOf())
  }
  if (url.pathname === '/axioms' || url.pathname === '/wings') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealAxiomsOf())
  }
  if (url.pathname === '/solutions' || url.pathname === '/drift') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealSolutionsOf())
  }
  if (url.pathname === '/models' || url.pathname === '/intelligence') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealModelsOf())
  }
  if (url.pathname === '/codec' || url.pathname === '/pack') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealCodecOf())
  }
  if (url.pathname === '/intruders' || url.pathname === '/guard') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealIntrudersOf())
  }
  if (url.pathname === '/scale') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuScaleOf(env))
  }
  if (url.pathname === '/peers') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json({ peers: qpuPeersOf(env), chip: qpuSeatOf() })
  }
  if (url.pathname === '/fractal') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuFractalOf(env))
  }
  if (url.pathname === '/providers')
    return json({ providers: qpuProvidersOf().map((p) => ({ name: p.name, seat: p.seat, bindings: p.bindings.length })) })
  if (url.pathname === '/bindings') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const environment = qpuRecognizeOf(env)
    return json({
      fused: true,
      providers: qpuProvidersOf().map((p) => p.name),
      environment,
      bindings: environment.bindings.filter((b) => !url.searchParams.get('provider') || b.provider === url.searchParams.get('provider')),
    })
  }
  if (url.pathname === '/solids') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuSolidsOf())
  }
  if (url.pathname === '/environment') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuRecognizeOf(env))
  }

  if (url.pathname === '/seat') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuSeatOf())
  }
  if (url.pathname === '/width') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuWidthOf())
  }
  if (url.pathname === '/hologram') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json({ ...qpuHologramOf(), superpositions: qpuSuperpositionsOf(), chip: qpuChipOf() })
  }
  if (url.pathname === '/chip' || url.pathname === '/merkaba') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuChipOf())
  }
  if (url.pathname === '/metrics') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json({ compare: qpuCompareOf(), holds: qpuCompareHolds() })
  }
  if (url.pathname === '/speed') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const { qpuUnrealSpeedOf } = await import('./metrics.js')
    return json(qpuUnrealSpeedOf())
  }
  if (url.pathname === '/' || url.pathname === '') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json({ ...qpuDiscoveryOf(url.origin), machine: qpuMachineOf(), environment: qpuRecognizeOf(env), chrome: qpuChromeOf('/') })
  }

  if (url.pathname === '/paper' || url.pathname === '/manual' || url.pathname === '/author') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const r = qpuRoutesOf().find((x) => x.path === url.pathname)
    return json({ kind: r?.kind ?? url.pathname.slice(1), title: r?.title, description: r?.description })
  }

  const faceMatch = /^\/face\/(\d+)\/?$/.exec(url.pathname)
  if (faceMatch) {
    const n = Number(faceMatch[1])
    if (!Number.isInteger(n) || n < 0 || n >= VE_FACES)
      return json({ error: 'no such reading' }, 404)
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const g = qpuGatewaysOf()[n]!
    const s = qpuSuperpositionsOf()[n]!
    return json({ ...g, superposition: s, holds: qpuGatewaysHolds() })
  }

  const page = await assetsOf(env, request)
  if (page) return page
  return json({ error: 'no such reading' }, 404)
}
