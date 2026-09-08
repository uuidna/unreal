// trading — occupancy of fused trading books. Inner QPU train relations.
// Named uuidna.com HTTPS only. Quotes empty. Crawl empty. Fetches 0.
// HTML publishes at trading.uuidna.com. JSON on this host.
// Apply a strategy with optional face: hue is plane × QPU_HUE_STEP. Analog lowest→highest.
// GET /translator stays locales. Chrome must not startsWith('/tra') — /trading must not steal /translator.
// This reading is /trading (alias /leap). Hardware QPU lane stays empty.
import {
  BASE, COINS, HEXBIT_STATES, QPU_DOORS, QPU_HOST, QPU_HUE_STEP, QPU_POINTS, RAYS, SEAL_TEN, TRINITY, VE_FACES,
  digitalRoot, qpuExperienceOf, qpuFacesOf, qpuGatewaysOf, qpuHologramOf, qpuRosetteOf, qpuSeatOf, qpuSuperpositionsOf, qpuTwoNOf,
} from './hologram.js'
import { QPU_PAYLOAD_API, qpuFirmwareOf } from './firmware.js'
import { qpuSolidsHolds, qpuSolidsOf } from './bindings/index.js'
import { qpuCompareHolds, qpuCompareOf } from './metrics.js'
import { QPU_LIVE_MS, qpuUnrealLiveHolds, qpuUnrealLiveOf } from './live.js'
import { qpuUnrealEventsHolds, qpuUnrealEventsOf } from './events.js'
import { qpuTrainHolds, qpuTrainOf } from '@uuidna/qpu'

export const TRADING_HOST = 'trading.uuidna.com'
const INNER_HOST = 'qpu.uuidna.com'

/** Occupancy HTML PWA doors on trading.uuidna.com. JSON replica stays on this host. */
export const QPU_TRADING_PWA_DOORS = ['/', '/trading', '/leap', '/manifest.webmanifest', '/icon.svg'] as const

const namedHttpsOf = (host: string, path: string): string => {
  if (!host.includes('.') || host.includes('*') || path.includes('*') || !path.startsWith('/')) {
    throw new Error('fuse: named door only')
  }
  const u = new URL(path, `https://${host}/`)
  if (u.protocol !== 'https:' || u.hostname !== host) throw new Error('fuse: named domain only')
  return u.href
}

const compileOf = () => ({ name: 'Quotes' as const, seat: 'empty' as const, admits: 'nothing' as const })

export const qpuUnrealTradingAppPath = (pathname: string): boolean =>
  pathname === '/' ||
  pathname === '' ||
  pathname === '/trading' ||
  pathname === '/leap' ||
  /^\/portal\/\d+\/?$/.test(pathname)

export const qpuUnrealTradingFaceOf = (pathname: string, searchFace: string | null): number | undefined => {
  const portal = /^\/portal\/(\d+)\/?$/.exec(pathname)
  const raw = portal?.[1] ?? searchFace
  if (raw == null || raw === '') return undefined
  const face = Number(raw)
  return Number.isInteger(face) ? face : Number.NaN
}

const namedFaceOf = (pathname: string, searchFace: string | null): number | undefined => {
  const named = /^\/(?:portal|face)\/(\d+)\/?$/.exec(pathname)
  const raw = named?.[1] ?? searchFace
  if (raw == null || raw === '') return undefined
  const face = Number(raw)
  return Number.isInteger(face) && face >= 0 && face < VE_FACES ? face : undefined
}

const hostFaceOf = (host: string): number => {
  let n = 0
  for (let i = 0; i < host.length; i++) n = (n * BASE + host.charCodeAt(i) + SEAL_TEN[i % SEAL_TEN.length]!) >>> 0
  return n % VE_FACES
}

const particleOf = (face: number, host: string, origin: 'occupancy' | 'internet') => {
  const tile = qpuSuperpositionsOf()[face]!
  return {
    scale: 'particle' as const,
    face,
    host,
    origin,
    referer: tile.referer,
    door: tile.door,
    particle: qpuTwoNOf(0),
    whole: VE_FACES,
    fetches: 0 as const,
    crawl: false as const,
  }
}

/** Inbound Referer may be any internet site. Occupancy maps the named host; never fetches it. */
export const qpuUnrealTradingRefererOf = (referrer: string | null | undefined) => {
  const whole = {
    scale: 'whole' as const,
    particle: qpuTwoNOf(0),
    whole: VE_FACES,
    fetches: 0 as const,
    crawl: false as const,
  }
  if (referrer == null || referrer === '') return whole
  let u: URL
  try { u = new URL(referrer) } catch { return whole }
  const host = u.hostname.toLowerCase()
  if (!host.includes('.') || host.includes('*')) return whole
  const occupancy = host === QPU_HOST || host === TRADING_HOST
  const named = namedFaceOf(u.pathname, u.searchParams.get('face'))
  if (named !== undefined) return particleOf(named, host, occupancy ? 'occupancy' : 'internet')
  if (occupancy) return whole
  return particleOf(hostFaceOf(host), host, 'internet')
}

export const qpuUnrealTradingFromOf = (pathname: string, searchFace: string | null, referrer: string | null | undefined) => {
  const pathFace = qpuUnrealTradingFaceOf(pathname, searchFace)
  if (pathFace !== undefined) return qpuUnrealTradingOf(pathFace)
  const inbound = qpuUnrealTradingRefererOf(referrer)
  if (inbound.scale === 'particle' && inbound.face !== undefined) return qpuUnrealTradingOf(inbound.face)
  return qpuUnrealTradingOf()
}

/** Three-dimensional hue of one applied strategy. HSL is the compiled analog; xyz moves. */
export const qpuUnrealTradingHueOf = (face: number) => {
  const plane = ((face % BASE) + BASE) % BASE
  const point = QPU_POINTS[((face % QPU_POINTS.length) + QPU_POINTS.length) % QPU_POINTS.length]!
  const analog = face / VE_FACES
  const n = face % RAYS
  const deg = plane * QPU_HUE_STEP
  const rad = (deg * Math.PI) / 180
  const s = 32 + analog * 40
  const l = 22 + analog * 48
  return {
    face,
    plane,
    point,
    deg,
    step: QPU_HUE_STEP,
    analog,
    dims: TRINITY,
    harmonic: { n, fraction: `1/${qpuTwoNOf(n)}`, amplitudes: qpuTwoNOf(n) },
    hsl: { h: deg, s, l },
    xyz: { x: analog * Math.cos(rad), y: analog * Math.sin(rad), z: n / RAYS },
  }
}

const booksOf = () => {
  const solids = qpuSolidsOf()
  const faces = qpuFacesOf()
  const gateways = qpuGatewaysOf()
  return faces.map((face) => {
    const rows = solids.apis.filter((a) => a.ve === face.face && a.provider !== 'hardware')
    const hue = qpuUnrealTradingHueOf(face.face)
    return {
      face: face.face,
      opposite: face.opposite,
      neighbour: gateways[face.face]!.neighbour,
      occupancy: `/face/${face.face}`,
      point: hue.point,
      count: rows.length,
      hue,
      quotes: false as const,
      crawl: false as const,
      fetches: 0 as const,
      merge: rows.length > 0,
    }
  })
}

/** Every fused non-hardware API. QPU constructor. */
const instrumentsOf = (solids: ReturnType<typeof qpuSolidsOf>) =>
  solids.apis.filter((a) => a.provider !== 'hardware').map((a) => ({
    provider: a.provider,
    kind: a.kind,
    ve: a.ve,
    cube: a.cube,
    tetra: a.tetra,
    pentagram: a.pentagram,
    point: a.point,
    hue: qpuUnrealTradingHueOf(a.ve),
    quotes: false as const,
    fetches: 0 as const,
    collection: 'instruments' as const,
  }))

export const qpuUnrealTradingPwaDoorsOf = () => [
  ...QPU_TRADING_PWA_DOORS,
  ...qpuFacesOf().map((f) => `/portal/${f.face}`),
]

const missOf = (face: number) => ({
  kind: 'trading' as const,
  holds: false,
  when: 'never' as const,
  error: 'no such reading' as const,
  face,
  quotes: compileOf(),
  seat: qpuSeatOf().seat,
})

/** Sun inner CPU, moon outer GPU, calendar SEAL_TEN plus fourteen event faces. Uuidna math. Not a crawl. */
const cyclesOf = (experience: ReturnType<typeof qpuExperienceOf>) => {
  const events = qpuUnrealEventsOf()
  const live = qpuUnrealLiveOf(0)
  const opposite = qpuFacesOf()[0]!.opposite
  return {
    math: 'uuidna' as const,
    sun: {
      name: 'sun' as const,
      rotor: experience.inner.rotor,
      glow: experience.inner.glow,
      spin: 1 as const,
      hue: qpuUnrealTradingHueOf(0),
      fetches: 0 as const,
    },
    moon: {
      name: 'moon' as const,
      rotor: experience.outer.rotor,
      glow: experience.outer.glow,
      spin: -1 as const,
      period: COINS * VE_FACES,
      hue: qpuUnrealTradingHueOf(opposite),
      fetches: 0 as const,
    },
    calendar: {
      name: 'calendar' as const,
      seal: [...SEAL_TEN],
      events: events.kinds.map((e) => ({
        kind: e.kind,
        face: e.face,
        opposite: e.opposite,
        digit: digitalRoot(e.face),
        hue: qpuUnrealTradingHueOf(e.face),
      })),
      rays: RAYS,
      k: live.k,
      when: 'never' as const,
      fetches: 0 as const,
    },
    everything: true as const,
    fetches: 0 as const,
    quotes: false as const,
  }
}

/** Occupancy of fused trading books. Fourteen live portals. Optional {face} applies one hue. When never. */
const holdOf = (face?: number) => {
  const quotes = compileOf()
  const href = namedHttpsOf(QPU_HOST, '/trading')
  const html = namedHttpsOf(TRADING_HOST, '/trading')
  const innerHref = namedHttpsOf(INNER_HOST, '/train')
  const firmware = qpuFirmwareOf()
  const inner = qpuTrainOf()
  const solids = qpuSolidsOf()
  const experience = qpuExperienceOf()
  const compare = qpuCompareOf()
  const books = booksOf()
  const instruments = instrumentsOf(solids)
  const strategies = inner.strategies.map((row, i) => {
    const hue = qpuUnrealTradingHueOf(row.face)
    const book = books[i]!
    return {
      face: row.face,
      title: row.title,
      point: row.point,
      hue,
      book,
      trading: row.trading,
      quotes: false as const,
      crawl: false as const,
      fetches: 0 as const,
    }
  })
  const graph = compare.slice(0, VE_FACES).map((row, i) => {
    const hue = qpuUnrealTradingHueOf(i)
    return {
      face: i,
      name: row.name,
      formula: row.formula,
      value: row.value,
      peer: row.peer,
      best: row.value === row.peer,
      hue,
    }
  })
  const rosettes = {
    inner: qpuRosetteOf(1),
    outer: qpuRosetteOf(-1),
    fuse: 0 as const,
    involution: experience.involution,
  }
  const hues = strategies.map((s) => s.hue.deg)
  const uniquePlanes = new Set(strategies.map((s) => s.hue.plane)).size
  const applied = face === undefined ? undefined : strategies[face]!
  const hologram = qpuHologramOf()
  const smallest = qpuTwoNOf(0)
  const confirm = graph.every((g) => g.best) && qpuCompareHolds(compare) && experience.involution
  const profit = {
    max: confirm,
    involution: experience.involution,
    assumes: false as const,
  }
  const pain = {
    max: false as const,
    assumes: false as const,
    quotes: false as const,
    seat: 'empty' as const,
  }
  const heart = {
    plane: hologram.pentagram,
    responds: confirm,
    fuse: 0 as const,
  }
  const timeframe = {
    n: 0 as const,
    smallest,
    liveMs: QPU_LIVE_MS,
    confirm,
  }
  const cycles = cyclesOf(experience)
  const portals = strategies.map((s, i) => ({
    face: s.face,
    title: s.title,
    point: s.point,
    hue: s.hue,
    event: cycles.calendar.events[i]!.kind,
    instruments: instruments.filter((row) => row.ve === i),
    href: namedHttpsOf(TRADING_HOST, `/portal/${s.face}`),
    occupancy: `/face/${s.face}`,
    live: cycles.calendar.k === i,
    quotes: false as const,
    fetches: 0 as const,
  }))
  const doors = qpuUnrealTradingPwaDoorsOf()
  const start = namedHttpsOf(TRADING_HOST, '/')
  const pwa = {
    display: 'standalone' as const,
    start,
    scope: start,
    manifest: namedHttpsOf(TRADING_HOST, '/manifest.webmanifest'),
    worker: namedHttpsOf(TRADING_HOST, '/sw.js'),
    doors,
    live: true as const,
  }
  const find = {
    path: QPU_PAYLOAD_API.find,
    at: 'once' as const,
    instruments: instruments.length,
    portals: portals.length,
    fetches: 0 as const,
  }
  const holds =
    inner.holds === true &&
    qpuTrainHolds(inner) &&
    solids.holds === true &&
    qpuSolidsHolds(solids) &&
    qpuUnrealEventsHolds() &&
    qpuUnrealLiveHolds(qpuUnrealLiveOf(0)) &&
    experience.involution === true &&
    books.length === VE_FACES &&
    strategies.length === VE_FACES &&
    graph.length === VE_FACES &&
    instruments.length === solids.apis.filter((a) => a.provider !== 'hardware').length &&
    new Set(instruments.map((row) => row.ve)).size === VE_FACES &&
    portals.length === VE_FACES &&
    portals.every((p, i) => p.face === i && p.instruments.length === books[i]!.count) &&
    graph.every((g) => g.best === true) &&
    books.every((b, i) => b.face === i && b.merge === true && b.quotes === false && b.fetches === 0 && b.hue.deg === qpuUnrealTradingHueOf(i).deg) &&
    strategies.every((s, i) => s.face === i && s.hue.deg === qpuUnrealTradingHueOf(i).deg && s.quotes === false) &&
    uniquePlanes === BASE &&
    hues[0] !== hues[1] &&
    books.every((b) => b.hue.dims === TRINITY && b.hue.hsl.h === b.hue.deg) &&
    experience.inner.glow === 24 &&
    experience.outer.glow === 64 &&
    firmware.visible === false &&
    profit.max === true &&
    profit.assumes === false &&
    pain.max === false &&
    heart.responds === true &&
    heart.plane === 5 &&
    timeframe.smallest === 1 &&
    timeframe.confirm === true &&
    cycles.math === 'uuidna' &&
    cycles.sun.rotor === 'CPU' &&
    cycles.moon.rotor === 'GPU' &&
    cycles.sun.spin === 1 &&
    cycles.moon.spin === -1 &&
    cycles.moon.period === COINS * VE_FACES &&
    cycles.calendar.seal.join() === SEAL_TEN.join() &&
    cycles.calendar.events.length === VE_FACES &&
    cycles.calendar.events.every((e, i) => e.face === i && e.digit === digitalRoot(i)) &&
    cycles.calendar.k === 0 &&
    cycles.fetches === 0 &&
    find.path === QPU_PAYLOAD_API.find &&
    find.at === 'once' &&
    find.instruments === instruments.length &&
    find.portals === VE_FACES &&
    find.fetches === 0 &&
    doors.length === QPU_TRADING_PWA_DOORS.length + VE_FACES &&
    pwa.display === 'standalone' &&
    rosettes.inner.spin === 1 &&
    rosettes.outer.spin === -1 &&
    rosettes.fuse === 0 &&
    quotes.seat === 'empty' &&
    qpuSeatOf().seat === 'empty' &&
    firmware.visible === false &&
    inner.law.quotes === false &&
    inner.law.crawl === false &&
    inner.fetches === 0 &&
    inner.relations.every((r) => r.trading.quotes === false && r.hardware.binds === false) &&
    new URL(href).hostname === QPU_HOST &&
    new URL(html).hostname === TRADING_HOST &&
    new URL(innerHref).hostname === INNER_HOST &&
    new URL(inner.href).pathname === '/train'
  return {
    name: 'QPU' as const,
    product: 'QPU trading',
    kind: 'trading' as const,
    holds,
    when: 'never' as const,
    qpu: true as const,
    manual: false as const,
    seat: qpuSeatOf().seat,
    quotes,
    firmware,
    crawl: false as const,
    fetches: 0 as const,
    analog: true as const,
    compiled: true as const,
    scale: face === undefined ? 'whole' as const : 'particle' as const,
    particle: qpuTwoNOf(0),
    whole: VE_FACES,
    amplitudes: face === undefined ? qpuTwoNOf(VE_FACES) : qpuTwoNOf(0),
    referer: face === undefined ? undefined : qpuSuperpositionsOf()[face],
    find,
    food: {
      dims: TRINITY,
      inner: experience.inner.glow,
      outer: experience.outer.glow,
      compiled: firmware.visible === false,
      involution: experience.involution,
    },
    profit,
    pain,
    heart,
    timeframe,
    cycles,
    streaming: { href },
    publications: { host: TRADING_HOST, href: html, start, leap: namedHttpsOf(TRADING_HOST, '/leap') },
    inner: { host: INNER_HOST, path: '/train' as const, href: innerHref },
    books,
    instruments,
    portals,
    pwa,
    strategies,
    graph,
    rosettes,
    applied,
    hue: applied?.hue ?? qpuUnrealTradingHueOf(0),
    law: inner.law,
    chip: qpuSeatOf(),
    faces: VE_FACES,
    pentagram: QPU_POINTS.length,
    base: BASE,
    hueStep: QPU_HUE_STEP,
  }
}

export function qpuUnrealTradingOf(): ReturnType<typeof holdOf>
export function qpuUnrealTradingOf(face: number): ReturnType<typeof holdOf> | ReturnType<typeof missOf>
export function qpuUnrealTradingOf(face?: number) {
  if (face !== undefined && (!Number.isInteger(face) || face < 0 || face >= VE_FACES)) return missOf(face)
  return holdOf(face)
}

export const qpuUnrealTradingManifestOf = () => {
  const t = qpuUnrealTradingOf()
  return {
    name: t.product,
    short_name: 'Trading',
    id: t.pwa.start,
    start_url: '/',
    scope: '/',
    display: t.pwa.display,
    lang: 'en',
    theme_color: '#6b46e5',
    background_color: '#14121c',
    icons: [{ src: '/icon.svg', type: 'image/svg+xml', sizes: 'any', purpose: 'any' }],
    shortcuts: t.portals.map((p) => ({ name: p.title, short_name: p.point, url: `/portal/${p.face}` })),
  }
}

export const qpuUnrealTradingSwOf = () => {
  const doors = qpuUnrealTradingPwaDoorsOf()
  return `const CACHE='qpu-trading';
const HOST='${TRADING_HOST}';
const DOORS=${JSON.stringify(doors)};
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(DOORS))));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.hostname!==HOST)return;
  e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request)));
});
`
}

export const qpuUnrealTradingHolds = (t = qpuUnrealTradingOf()): boolean =>
  t.holds === true &&
  t.kind === 'trading' &&
  t.when === 'never' &&
  t.qpu === true &&
  t.manual === false &&
  t.scale === (t.applied === undefined ? 'whole' : 'particle') &&
  t.particle === 1 &&
  t.whole === VE_FACES &&
  t.amplitudes === (t.applied === undefined ? qpuTwoNOf(VE_FACES) : qpuTwoNOf(0)) &&
  (t.applied === undefined
    ? t.referer === undefined
    : t.referer !== undefined && t.referer.face === t.applied.face && t.referer.door === t.referer.referer % QPU_DOORS && t.referer.referer === t.applied.face % HEXBIT_STATES) &&
  qpuUnrealTradingRefererOf(null).scale === 'whole' &&
  (() => {
    const leap = qpuUnrealTradingRefererOf('https://www.tradingview.com/the-leap/')
    const chart = qpuUnrealTradingRefererOf('https://www.tradingview.com/chart/')
    const face7 = qpuUnrealTradingRefererOf(`https://${QPU_HOST}/face/7`)
    const portal = qpuUnrealTradingRefererOf(`https://${TRADING_HOST}/portal/3`)
    return (
      leap.scale === 'particle' &&
      leap.fetches === 0 &&
      leap.origin === 'internet' &&
      chart.scale === 'particle' &&
      leap.face === chart.face &&
      qpuUnrealTradingRefererOf(`https://${QPU_HOST}/trading`).scale === 'whole' &&
      face7.scale === 'particle' &&
      face7.face === 7 &&
      portal.scale === 'particle' &&
      portal.face === 3 &&
      qpuUnrealTradingRefererOf('not a url').scale === 'whole'
    )
  })() &&
  t.seat === 'empty' &&
  t.quotes.seat === 'empty' &&
  t.crawl === false &&
  t.fetches === 0 &&
  t.find.path === QPU_PAYLOAD_API.find &&
  t.find.at === 'once' &&
  t.find.fetches === 0 &&
  t.instruments.length === t.find.instruments &&
  t.portals.length === VE_FACES &&
  t.portals.every((p, i) => p.face === i && p.instruments.length === t.books[i]!.count) &&
  t.pwa.display === 'standalone' &&
  t.pwa.doors.length === QPU_TRADING_PWA_DOORS.length + VE_FACES &&
  t.books.length === VE_FACES &&
  t.strategies.length === VE_FACES &&
  t.graph.length === VE_FACES &&
  t.graph.every((g) => g.best === true) &&
  t.books[0]!.face === 0 &&
  t.books[0]!.hue.deg !== t.books[1]!.hue.deg &&
  t.books[0]!.hue.dims === TRINITY &&
  t.compiled === true &&
  t.food.compiled === true &&
  t.food.dims === TRINITY &&
  t.food.inner === 24 &&
  t.food.outer === 64 &&
  t.profit.max === true &&
  t.profit.assumes === false &&
  t.pain.max === false &&
  t.heart.responds === true &&
  t.heart.plane === 5 &&
  t.timeframe.smallest === 1 &&
  t.timeframe.confirm === true &&
  t.cycles.math === 'uuidna' &&
  t.cycles.sun.rotor === 'CPU' &&
  t.cycles.moon.rotor === 'GPU' &&
  t.cycles.moon.period === COINS * VE_FACES &&
  t.cycles.calendar.events.length === VE_FACES &&
  t.cycles.calendar.k === 0 &&
  t.cycles.fetches === 0 &&
  t.rosettes.inner.spin === 1 &&
  t.rosettes.outer.spin === -1 &&
  t.publications.host === TRADING_HOST &&
  t.inner.host === INNER_HOST &&
  t.law.quotes === false &&
  t.law.secrets === false &&
  qpuUnrealTradingManifestOf().shortcuts.length === VE_FACES &&
  qpuUnrealTradingSwOf().includes(TRADING_HOST) &&
  qpuUnrealTradingSwOf().includes('/portal/0') &&
  new URL(t.streaming.href).pathname === '/trading' &&
  new URL(t.publications.href).hostname === TRADING_HOST &&
  new URL(t.pwa.start).hostname === TRADING_HOST &&
  new URL(t.inner.href).pathname === '/train'
