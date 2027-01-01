// seed — one payload.find for the occupancy Payload UI hologram. Widgets stay off payload.
import './licence.js'
import {
  BASE, DONATE_URL, HANDLE_BITS, QPU_HOST, QPU_HUE_STEP, QPU_POINTS, QPU_STAR_PTS, VE_FACES,
  donateUrl, qpuChipOf, qpuDirectionOf, qpuFacesOf, qpuGatewaysHolds, qpuGatewaysOf, qpuHandleMaskOf,
  qpuHologramOf, qpuMachineOf, qpuSeatOf, qpuStarStrokeOf, qpuSuperpositionsOf, qpuTokensOf,
  qpuTwoNOf, qpuWidthOf,
} from './hologram.js'
import {
  qpuNavOf, qpuSearchIndexOf, qpuSearchOf, qpuSidebarMapOf, qpuViteDoorsOf,
} from './chrome.js'
import { qpuCompareHolds, qpuCompareOf } from './metrics.js'
import { qpuOgDocOf, qpuOgOf } from './og.js'
import { qpuRoutesOf, qpuSeoOf, type HeadTuple } from './seo.js'
import { QPU_PAYLOAD_API } from './firmware.js'
import { qpuUnrealEngineOf, qpuUnrealWorldsOf } from './engine.js'
import { qpuUnrealScanOf } from './scan.js'
import { qpuUnrealTradingOf } from './trading.js'
import { qpuUnrealHardwareOf } from './hardware.js'
import { qpuUnrealTheoremsOf } from './theorems.js'
import { qpuUnrealCernOf } from './cern.js'
import { qpuUnrealAxiomsOf } from './axioms.js'
import { qpuUnrealSolutionsOf } from './solutions.js'
import { qpuUnrealModelsOf } from './models.js'
import { qpuUnrealCodecOf } from './codec.js'
import { qpuUnrealIntrudersOf } from './intruders.js'
import { qpuUnrealSpeedOf } from './metrics.js'
import { qpuUnrealStandingOf } from './standing.js'
import { qpuUnrealExperienceOf } from './experience.js'
import { qpuUnrealLiveOf } from './live.js'
import { qpuUnrealEventsOf } from './events.js'
import { qpuUnrealBootOf } from './boot.js'
import { qpuUnrealTranslatorOf } from './translator.js'
import { qpuWidgetsHolds, qpuWidgetsOf } from './widgets.js'

export { qpuSearchOf }

/** One occupancy seed. Payload UI occupies this find. Occupancy 404s /pwa. Widgets payload stays false. */
export const qpuUnrealFindOf = () => {
  const find = QPU_PAYLOAD_API.find
  const superpositions = qpuSuperpositionsOf()
  const gateways = qpuGatewaysOf()
  const seat = qpuSeatOf()
  const width = qpuWidthOf()
  const hologram = qpuHologramOf()
  const chip = qpuChipOf()
  const machine = qpuMachineOf()
  const nav = qpuNavOf()
  const sidebar = qpuSidebarMapOf()
  const doors = qpuViteDoorsOf()
  const faces = qpuFacesOf()
  const compare = qpuCompareOf()
  const og = qpuOgOf()
  const origin = `https://${QPU_HOST}`
  const hardware = qpuUnrealHardwareOf()
  const theorems = qpuUnrealTheoremsOf()
  const cern = qpuUnrealCernOf()
  const axioms = qpuUnrealAxiomsOf()
  const standing = qpuUnrealStandingOf()
  const engine = qpuUnrealEngineOf()
  const worlds = qpuUnrealWorldsOf()
  const scan = qpuUnrealScanOf()
  const trading = qpuUnrealTradingOf()
  const experience = qpuUnrealExperienceOf()
  const live = qpuUnrealLiveOf(0)
  const events = qpuUnrealEventsOf()
  const boot = qpuUnrealBootOf()
  const translator = qpuUnrealTranslatorOf()
  const widgets = qpuWidgetsOf(0)
  const solutions = qpuUnrealSolutionsOf()
  const models = qpuUnrealModelsOf()
  const codec = qpuUnrealCodecOf()
  const intruders = qpuUnrealIntrudersOf()
  const speed = qpuUnrealSpeedOf()
  const direction = qpuDirectionOf()
  const readings: Record<string, unknown> = {
    '/seat': seat,
    '/width': width,
    '/hologram': { ...hologram, superpositions, chip },
    '/chip': chip,
    '/merkaba': chip,
    '/gateways': { neighbours: gateways.length, gateways, holds: qpuGatewaysHolds(gateways) },
    '/metrics': { compare, holds: qpuCompareHolds(compare) },
    '/hardware': hardware,
    '/capacity': hardware,
    '/theorems': theorems,
    '/cited': theorems,
    '/cern': cern,
    '/lhc': cern,
    '/axioms': axioms,
    '/wings': axioms,
    '/solutions': solutions,
    '/drift': solutions,
    '/models': models,
    '/intelligence': models,
    '/codec': codec,
    '/pack': codec,
    '/intruders': intruders,
    '/guard': intruders,
    '/speed': speed,
    '/standing': standing,
    '/census': standing,
    '/engine': engine,
    '/docs': engine,
    '/worlds': worlds,
    '/build': worlds,
    '/scan': scan,
    '/parser': scan,
    '/trading': trading,
    '/leap': trading,
    '/experience': experience,
    '/involution': experience,
    '/live': live,
    '/now': live,
    '/events': events,
    '/listen': events,
    '/boot': boot,
    '/netboot': boot,
    '/translator': translator,
    '/locale': translator,
    '/widgets': widgets,
  }
  for (const g of gateways) {
    readings[`/face/${g.face}`] = { ...g, superposition: superpositions[g.face], holds: true }
  }
  const seo = Object.fromEntries(qpuRoutesOf().map((r) => {
    const doc = qpuOgDocOf({ title: r.title, description: r.description })
    return [r.path, qpuSeoOf(r.path, doc)]
  }))
  const holds =
    find === 'payload.find' &&
    QPU_PAYLOAD_API.ui === 'payload-ui' &&
    widgets.payload === false &&
    qpuWidgetsHolds(widgets) &&
    solutions.holds === true &&
    solutions.cancer.forming === false &&
    !('/pwa' in readings) &&
    !('/config' in readings) &&
    !('/train' in readings) &&
    machine.host === QPU_HOST &&
    qpuSeatOf().seat === 'empty'
  return {
    find,
    api: QPU_PAYLOAD_API.ui,
    holds,
    host: QPU_HOST,
    origin,
    donate: donateUrl(origin),
    wallet: DONATE_URL,
    seat,
    width,
    hologram,
    machine,
    chip,
    tokens: qpuTokensOf(),
    cells: superpositions.length,
    veFaces: VE_FACES,
    base: BASE,
    hueStep: QPU_HUE_STEP,
    points: [...QPU_POINTS],
    starPts: QPU_STAR_PTS.map(([x, y]) => [x, y] as const),
    starStroke: [...qpuStarStrokeOf()],
    handleBits: HANDLE_BITS,
    handleMask: qpuHandleMaskOf(HANDLE_BITS),
    handleSpan: qpuTwoNOf(HANDLE_BITS),
    superpositions,
    faces,
    gateways,
    nav,
    sidebar,
    doors,
    searchIndex: qpuSearchIndexOf(),
    compare,
    direction,
    og,
    readings,
    seo,
  }
}

export const qpuUnrealFindHolds = (s = qpuUnrealFindOf()): boolean =>
  s.holds === true &&
  s.find === 'payload.find' &&
  s.api === 'payload-ui' &&
  s.host === QPU_HOST &&
  s.veFaces === VE_FACES &&
  s.seat.seat === 'empty' &&
  !('/pwa' in s.readings) &&
  !('/config' in s.readings) &&
  (s.readings['/widgets'] as { payload: boolean }).payload === false &&
  (s.readings['/solutions'] as { holds: boolean; cancer: { forming: boolean } }).holds === true &&
  (s.readings['/solutions'] as { cancer: { forming: boolean } }).cancer.forming === false

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const renderHeadTuple = (tuple: HeadTuple): string => {
  const [tag, attrs, content] = tuple
  const attrText = Object.entries(attrs)
    .map(([k, v]) => ` ${k}="${escapeHtml(String(v))}"`)
    .join('')
  if (tag === 'meta' || tag === 'link') return `<${tag}${attrText}>`
  return `<${tag}${attrText}>${content ?? ''}</${tag}>`
}

/** Workers-safe Payload UI stylesheet bound to the hologram CSS custom properties. */
export const payloadUiCssOf = (): string => {
  const tokens = Object.entries(qpuTokensOf())
    .map(([k, v]) => `  ${k}: ${v};`)
    .join('\n')
  return `:root {
${tokens}
  --bg: #0b0d12;
  --surface: #121620;
  --border: #242b3b;
  --text: #eef1f7;
  --muted: #9aa6be;
  --accent: #8b7bff;
  color-scheme: dark light;
}
@media (prefers-color-scheme: light) {
  :root {
    --bg: #f7f8fb;
    --surface: #ffffff;
    --border: #dce2ee;
    --text: #101522;
    --muted: #4b566d;
    --accent: #5338d1;
  }
}
* { box-sizing: border-box; }
body { margin: 0; font-family: ui-sans-serif, system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); line-height: 1.6; }
a { color: var(--accent); text-decoration: none; }
a:hover { text-decoration: underline; }
.skip-link { position: absolute; left: -9999px; top: 0; background: var(--accent); color: #fff; padding: 0.5rem 1rem; z-index: 100; }
.skip-link:focus { left: 0.5rem; top: 0.5rem; }
header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.9rem 1.5rem; border-bottom: 1px solid var(--border); background: var(--surface); }
.brand { display: inline-flex; align-items: center; gap: 0.5rem; font-weight: 600; color: var(--text); }
nav.primary { display: flex; flex-wrap: wrap; gap: 1rem; font-size: 0.9rem; }
nav.primary details summary { cursor: pointer; color: var(--muted); }
nav.primary ul, aside ul { list-style: none; margin: 0.35rem 0 0; padding: 0; }
nav.primary li, aside li { margin: 0.2rem 0; }
.layout { display: grid; grid-template-columns: minmax(220px, 270px) minmax(0, 1fr); gap: 1.5rem; max-width: 1200px; margin: 0 auto; padding: 1.5rem; }
aside { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 1rem; font-size: 0.9rem; align-self: start; }
aside h2 { margin: 0.75rem 0 0.25rem; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); }
aside h2:first-child { margin-top: 0; }
main { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 1.75rem; min-width: 0; }
main h1 { margin-top: 0; font-size: 1.7rem; word-break: break-word; }
pre { overflow-x: auto; padding: 1rem; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); }
code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.9rem; }
.links { color: var(--muted); font-size: 0.9rem; }
footer { max-width: 1200px; margin: 0 auto; padding: 0 1.5rem 2rem; color: var(--muted); font-size: 0.85rem; }
@media (max-width: 820px) { .layout { grid-template-columns: 1fr; } }
`
}

/** Workers-safe Payload UI HTML renderer fused with SEO metadata, nav, sidebar, and Payload find reading. */
export const payloadUiHtmlOf = (
  input = '/',
  opts?: { cacheEpoch?: string; pack?: ReturnType<typeof qpuUnrealFindOf> },
): string => {
  const pack = opts?.pack ?? qpuUnrealFindOf()
  const path = input.trim() === '' ? '/' : (input.startsWith('/') ? input : `/${input}`).replace(/\/+$/, '') || '/'
  const cacheEpoch = opts?.cacheEpoch ?? 'payload-ui-v1'
  const seo = pack.seo[path] ?? qpuSeoOf(path, qpuOgDocOf({ title: `Unreal · ${path}`, description: `Unreal QPU Engine reading at ${path}. Seat ${pack.seat.seat}.` }))
  const nav = pack.nav
  const sidebar = pack.sidebar[path] ?? pack.sidebar['/'] ?? []
  const reading = pack.readings[path]
  const navHtml = nav
    .map(
      (g) =>
        `<details><summary>${escapeHtml(g.text)}</summary><ul>${g.items
          .map((it) => `<li><a href="${escapeHtml(it.link)}">${escapeHtml(it.text)}</a></li>`)
          .join('')}</ul></details>`,
    )
    .join('')
  const sideHtml = sidebar
    .map(
      (g) =>
        `<h2>${escapeHtml(g.text)}</h2><ul>${g.items
          .map((it) => `<li><a href="${escapeHtml(it.link)}">${escapeHtml(it.text)}</a></li>`)
          .join('')}</ul>`,
    )
    .join('')
  const headHtml = seo.head.map(renderHeadTuple).join('\n  ')
  const readingSummary = reading
    ? `<pre><code>${escapeHtml(JSON.stringify(reading, null, 2).slice(0, 4000))}</code></pre>`
    : `<p class="links">Seat <code>${escapeHtml(pack.seat.seat)}</code> · ${pack.veFaces} VE faces · ${pack.cells} lattice cells.</p>`
  return `<!DOCTYPE html>
<html lang="en-US" data-qpu="hologram" data-computer="qpu" data-engine="unreal" data-firmware="payload-ui" data-payload-cache-epoch="${escapeHtml(cacheEpoch)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(seo.title)}</title>
  <meta name="description" content="${escapeHtml(seo.description)}">
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/payload-ui.css">
  <meta name="theme-color" content="#6b46e5">
  ${headHtml}
</head>
<body>
  <a class="skip-link" href="#main">Skip to reading</a>
  <header>
    <a class="brand" href="/">
      <img src="/icon.svg" alt="" width="24" height="24">
      <span>Unreal</span>
    </a>
    <nav class="primary" aria-label="Primary">${navHtml}</nav>
  </header>
  <div class="layout">
    <aside aria-label="Sidebar">${sideHtml}</aside>
    <main id="main">
      <h1>${escapeHtml(seo.title)}</h1>
      <p>${escapeHtml(seo.description)}</p>
      ${readingSummary}
      <p class="links">
        <a href="${escapeHtml(path)}" rel="alternate" type="application/json">JSON reading</a>
        · <a href="/mcp">MCP</a>
        · <a href="/api/cache/epoch">Cache epoch</a>
        · <a href="${escapeHtml(pack.donate)}">Support</a>
      </p>
    </main>
  </div>
  <footer>
    <span>Unreal QPU Engine · firmware=payload-ui · cache-epoch=${escapeHtml(cacheEpoch)} · CC BY-NC-ND 4.0</span>
  </footer>
</body>
</html>
`
}
