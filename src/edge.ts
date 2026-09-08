// edge — THE QPU WORKER. JSON readings and VitePress hologram at https://unreal.uuidna.com
//
// Same doors, two readings: Accept text/html → site; otherwise JSON.
// Nav / sidebar / search are computed upon request. Seat stays empty.
import { QPU_HOST, qpuChipOf, qpuExperienceOf, qpuHologramOf, qpuMachineOf, qpuSeatOf, qpuSuperpositionsOf, qpuWidthOf } from './hologram.js'
import { UNREAL_ENGINE_HOST, qpuUnrealEngineOf } from './unreal.js'
import { qpuUnrealScienceOf } from './science.js'
import { qpuUnrealAcademyOf } from './academy.js'
import { qpuUnrealMillenniumOf } from './millennium.js'
import { qpuUnrealPoemsOf } from './poems.js'
import { qpuUnrealAppsOf } from './apps.js'
import { qpuUnrealBindingsOf } from './mapping.js'
import { qpuUnrealReleasesOf } from './releases.js'
import { qpuUnrealTheoremsOf } from './theorems.js'
import { qpuUnrealAxiomsOf } from './axioms.js'
import { qpuUnrealWorldsOf } from './worlds.js'
import { qpuUnrealMusicOf } from './music.js'
import { qpuUnrealArtOf } from './art.js'
import { qpuUnrealLiteratureOf } from './literature.js'
import { qpuUnrealMathOf } from './math.js'
import { qpuUnrealSpeechOf } from './speech.js'
import { qpuUnrealTranslatorOf } from './translator.js'
import { qpuUnrealHumanOf } from './human.js'
import { qpuUnrealDesignOf } from './design.js'
import { qpuUnrealQualityOf } from './quality.js'
import { qpuUnrealBattleOf } from './battle.js'
import { qpuUnrealStrategiesOf } from './strategies.js'
import { qpuUnrealDocsOf } from './docs.js'
import { qpuUnrealAuditOf } from './audit.js'
import { qpuUnrealMessageOf } from './message.js'
import { qpuUnrealGraphOf } from './graph.js'
import { qpuUnrealCardOf } from './card.js'
import { qpuUnrealAnimationOf } from './animation.js'
import { qpuUnrealLocalesOf } from './locales.js'
import { qpuUnrealLibraryOf } from './library.js'
import { qpuUnrealCollectionsOf } from './collections.js'
import { qpuUnrealRolesOf } from './roles.js'
import { qpuUnrealIconsOf } from './icons.js'
import { qpuUnrealSymbolsOf } from './symbols.js'
import { qpuUnrealGamesOf } from './games.js'
import { qpuUnrealHeartOf } from './heart.js'
import { qpuUnrealTeamsOf } from './teams.js'
import { qpuUnrealFontsOf } from './fonts.js'
import { qpuUnrealSquadOf } from './squad.js'
import { qpuUnrealCdnOf } from './cdn.js'
import { qpuUnrealAuthOf } from './auth.js'
import { qpuUnrealChatOf } from './chat.js'
import { qpuUnrealMailOf } from './mail.js'
import { qpuUnrealImagineOf } from './imagine.js'
import { qpuUnrealSpeedOf } from './perf.js'
import { qpuUnrealLedgerOf } from './ledger.js'
import { qpuUnrealKernelOf } from './kernel.js'
import { qpuUnrealNextOf } from './next.js'
import { qpuUnrealRadioOf } from './radio.js'
import { qpuUnrealCalcOf } from './calc.js'
import { qpuUnrealInvoluteOf } from './involute.js'
import { qpuUnrealLifeOf } from './life.js'
import { qpuUnrealLinuxOf } from './linux.js'
import { satelliteByHost, satelliteByPath } from './satellites.js'
import { UNREAL_INVOLUTION_HOST, qpuUnrealInvolutionOf } from './involution.js'
import { qpuUnrealPlayerOf } from './player.js'
import { qpuUnrealTournamentOf } from './tournament.js'
import { qpuUnrealChessOf } from './chess.js'
import { qpuUnrealRealizeOf } from './realize.js'
import { QPU_EVENT_LISTEN, qpuEventOf, qpuEventsHolds, qpuEventsOf } from './events.js'
import { qpuBootOf } from './boot.js'
import { STANDING, standingByFileOf, qpuStandingFilesOf, qpuStandingOf } from './standing.js'
import { qpuChromeOf, qpuNavOf, qpuSearchOf, qpuSidebarOf } from './chrome.js'
import { qpuCompareHolds, qpuCompareOf } from './metrics.js'
import { qpuDiscoveryOf } from './discovery.js'
import { handleQpuMcpRpc, qpuMcpDiscoveryOf } from './mcp-rpc.js'
import { qpuRobotsTxtOf, qpuSitemapXmlOf } from './seo.js'
import { qpuProvidersOf, qpuRecognizeOf } from './bindings/index.js'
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

const wantsHtml = (request: Request): boolean =>
  (request.headers.get('accept') || '').includes('text/html')

async function assetsOf(env: QpuEnv | undefined, request: Request): Promise<Response | null> {
  if (!env?.ASSETS) return null
  const asset = await env.ASSETS.fetch(request)
  const headers = new Headers(asset.headers)
  const path = new URL(request.url).pathname
  if (/^\/assets\/.+\.[A-Za-z0-9_-]{6,}\.(js|css|woff2?)$/.test(path))
    headers.set('cache-control', 'public, max-age=31536000, immutable')
  headers.set('access-control-allow-origin', '*')
  return new Response(asset.body, { status: asset.status, headers })
}

export { qpuDiscoveryOf } from './discovery.js'

/** handleQpuFetch(request, env?) → JSON reading or VitePress hologram. Workers-safe. */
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

  if (request.method !== 'GET')
    return json({ error: 'GET a reading — / /seat /width /hologram /chip /merkaba /metrics /speed /fractal /scale /og /og.svg /unreal /engine /live /experience /involution /pair /science /domains /academy /school /millennium /clay /poems /sonnet /apps /products /mapping /input /releases /versions /theorems /cited /axioms /wings /worlds /levels /music /audio /art /look /literature /narrative /math /vectors /speech /voice /translator /locale /locales /i18n /library /fab /collections /sets /roles /netrole /icons /glyphs /symbols /sigils /games /titles /heart /pulse /teams /factions /fonts /typeface /squad /lineup /cdn /cache /auth /session /chat /room /mail /post /imagine /vision /perf /fps /audit /ledger /uuidna /kernel /next /canary /radio /broadcast /calc /compute /involute /gear /life /creature /linux /uname /gold /ore /analyze /probe /research /lab /measure /gauge /i /iota /install /iso /human /metahuman /design /ui /quality /presets /battle /combat /strategies /tactics /docs /guides /insights /trace /message /bus /graph /nodes /card /deck /animation /anim /player /tournament /chess /realize /events /boot /standing /nav /sidebar /search /superpositions /bindings /environment /mcp /sse /ws' }, 405)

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
  if (url.pathname === '/nav') return json({ nav: qpuNavOf() })
  if (url.pathname === '/sidebar') return json({ path: url.searchParams.get('path') || '/', sidebar: qpuSidebarOf(url.searchParams.get('path') || '/') })
  if (url.pathname === '/search') return json(qpuSearchOf(url.searchParams.get('q') || ''))
  if (url.pathname === '/superpositions')
    return json({ veFaces: qpuHologramOf().veFaces, superpositions: qpuSuperpositionsOf() })
  if (url.pathname === '/sse') return handleQpuSse(env)
  if (url.pathname === '/live') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const { qpuLiveOf } = await import('./live.js')
    const at = Number(url.searchParams.get('at'))
    return json(qpuLiveOf(at === at && at >= 0 ? at : Date.now()))
  }
  if (url.pathname === '/unreal' || url.pathname === '/engine') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealEngineOf())
  }
  if (url.pathname === '/experience') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuExperienceOf())
  }
  if (url.pathname === '/involution' || url.pathname === '/pair') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const at = Number(url.searchParams.get('at'))
    return json(qpuUnrealInvolutionOf(at === at && at >= 0 ? at : 0))
  }
  if (url.pathname === '/science' || url.pathname === '/domains') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealScienceOf())
  }
  if (url.pathname === '/academy' || url.pathname === '/school') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealAcademyOf())
  }
  if (url.pathname === '/millennium' || url.pathname === '/clay') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealMillenniumOf())
  }
  if (url.pathname === '/poems' || url.pathname === '/sonnet') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealPoemsOf())
  }
  if (url.pathname === '/apps' || url.pathname === '/products') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealAppsOf())
  }
  if (url.pathname === '/mapping' || url.pathname === '/input') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealBindingsOf())
  }
  if (url.pathname === '/releases' || url.pathname === '/versions') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealReleasesOf())
  }
  if (url.pathname === '/theorems' || url.pathname === '/cited') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealTheoremsOf())
  }
  if (url.pathname === '/axioms' || url.pathname === '/wings') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealAxiomsOf())
  }
  if (url.pathname === '/worlds' || url.pathname === '/levels') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealWorldsOf())
  }
  if (url.pathname === '/music' || url.pathname === '/audio') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealMusicOf())
  }
  if (url.pathname === '/art' || url.pathname === '/look') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealArtOf())
  }
  if (url.pathname === '/literature' || url.pathname === '/narrative') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealLiteratureOf())
  }
  if (url.pathname === '/math' || url.pathname === '/vectors') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealMathOf())
  }
  if (url.pathname === '/speech' || url.pathname === '/voice') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealSpeechOf())
  }
  if (url.pathname === '/translator' || url.pathname === '/locale') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealTranslatorOf())
  }
  if (url.pathname === '/human' || url.pathname === '/metahuman') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealHumanOf())
  }
  if (url.pathname === '/design' || url.pathname === '/ui') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealDesignOf())
  }
  if (url.pathname === '/quality' || url.pathname === '/presets') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealQualityOf())
  }
  if (url.pathname === '/battle' || url.pathname === '/combat') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealBattleOf())
  }
  if (url.pathname === '/strategies' || url.pathname === '/tactics') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealStrategiesOf())
  }
  if (url.pathname === '/docs' || url.pathname === '/guides') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealDocsOf())
  }
  if (url.pathname === '/insights' || url.pathname === '/trace') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealAuditOf())
  }
  if (url.pathname === '/message' || url.pathname === '/bus') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealMessageOf())
  }
  if (url.pathname === '/graph' || url.pathname === '/nodes') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealGraphOf())
  }
  if (url.pathname === '/card' || url.pathname === '/deck') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealCardOf())
  }
  if (url.pathname === '/animation' || url.pathname === '/anim') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealAnimationOf())
  }
  if (url.pathname === '/locales' || url.pathname === '/i18n') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealLocalesOf())
  }
  if (url.pathname === '/library' || url.pathname === '/fab') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealLibraryOf())
  }
  if (url.pathname === '/collections' || url.pathname === '/sets') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealCollectionsOf())
  }
  if (url.pathname === '/roles' || url.pathname === '/netrole') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealRolesOf())
  }
  if (url.pathname === '/icons' || url.pathname === '/glyphs') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealIconsOf())
  }
  if (url.pathname === '/symbols' || url.pathname === '/sigils') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealSymbolsOf())
  }
  if (url.pathname === '/games' || url.pathname === '/titles') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealGamesOf())
  }
  if (url.pathname === '/heart' || url.pathname === '/pulse') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealHeartOf())
  }
  if (url.pathname === '/teams' || url.pathname === '/factions') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealTeamsOf())
  }
  if (url.pathname === '/fonts' || url.pathname === '/typeface') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealFontsOf())
  }
  if (url.pathname === '/squad' || url.pathname === '/lineup') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealSquadOf())
  }
  if (url.pathname === '/cdn' || url.pathname === '/cache') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealCdnOf())
  }
  if (url.pathname === '/auth' || url.pathname === '/session') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealAuthOf())
  }
  if (url.pathname === '/chat' || url.pathname === '/room') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealChatOf())
  }
  if (url.pathname === '/mail' || url.pathname === '/post') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealMailOf())
  }
  if (url.pathname === '/imagine' || url.pathname === '/vision') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealImagineOf())
  }
  if (url.pathname === '/perf' || url.pathname === '/fps') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealSpeedOf())
  }
  if (url.pathname === '/audit' || url.pathname === '/ledger') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealLedgerOf())
  }
  if (url.pathname === '/uuidna' || url.pathname === '/kernel') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealKernelOf())
  }
  if (url.pathname === '/next' || url.pathname === '/canary') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealNextOf())
  }
  if (url.pathname === '/radio' || url.pathname === '/broadcast') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealRadioOf())
  }
  if (url.pathname === '/calc' || url.pathname === '/compute') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealCalcOf())
  }
  if (url.pathname === '/involute' || url.pathname === '/gear') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealInvoluteOf())
  }
  if (url.pathname === '/life' || url.pathname === '/creature') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealLifeOf())
  }
  if (url.pathname === '/linux' || url.pathname === '/uname') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealLinuxOf())
  }
  {
    const sat = satelliteByPath(url.pathname)
    if (sat) {
      if (html) { const a = await assetsOf(env, request); if (a) return a }
      return json(sat.of())
    }
  }
  if (url.pathname === '/player') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const at = Number(url.searchParams.get('at'))
    return json(qpuUnrealPlayerOf(at === at && at >= 0 ? at : Date.now()))
  }
  if (url.pathname === '/tournament') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const at = Number(url.searchParams.get('at'))
    return json(qpuUnrealTournamentOf(at === at && at >= 0 ? at : Date.now()))
  }
  if (url.pathname === '/chess') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuUnrealChessOf())
  }
  if (url.pathname === '/realize') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const rounds = Number(url.searchParams.get('rounds'))
    return json(qpuUnrealRealizeOf(rounds === rounds && rounds >= 1 ? rounds : 8))
  }
  if (url.pathname === '/events') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json({ kinds: qpuEventsOf(), listen: QPU_EVENT_LISTEN, holds: qpuEventsHolds(), seat: qpuSeatOf() })
  }
  if (url.pathname === '/boot') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json(qpuBootOf())
  }
  if (url.pathname === '/standing') {
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    const file = url.searchParams.get('file') || undefined
    const roleRaw = url.searchParams.get('role')
    const role = roleRaw === 'is' || roleRaw === 'can' || roleRaw === 'may' ? roleRaw : undefined
    if (file || role) return json(qpuStandingOf({ file, role }))
    return json({ files: qpuStandingFilesOf(), byFile: standingByFileOf(), standing: STANDING })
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
    const { qpuSpeedOf } = await import('./metrics.js')
    return json({ speed: qpuSpeedOf(4), seat: qpuSeatOf() })
  }
  if (url.pathname === '/' || url.pathname === '') {
    if (host === UNREAL_ENGINE_HOST) return json(qpuUnrealEngineOf())
    if (host === UNREAL_INVOLUTION_HOST) return json(qpuUnrealInvolutionOf())
    const sat = satelliteByHost(host)
    if (sat && sat.id !== 'kernel') return json(sat.of())
    if (html) { const a = await assetsOf(env, request); if (a) return a }
    return json({ ...qpuDiscoveryOf(url.origin), machine: qpuMachineOf(), environment: qpuRecognizeOf(env), chrome: qpuChromeOf('/') })
  }

  const page = await assetsOf(env, request)
  if (page) return page
  return json({ error: 'no such reading' }, 404)
}
