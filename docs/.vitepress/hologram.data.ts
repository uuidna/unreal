import { defineLoader } from 'vitepress'
import {
  BASE, DONATE_URL, HANDLE_BITS, QPU_HOST, QPU_HUE_STEP, QPU_POINTS, QPU_STAR_PTS, VE_FACES,
  donateUrl, qpuChipOf, qpuFacesOf, qpuGatewaysHolds, qpuGatewaysOf, qpuHandleMaskOf,
  qpuHologramOf, qpuMachineOf, qpuSeatOf, qpuStarStrokeOf, qpuSuperpositionsOf, qpuTokensOf,
  qpuTwoNOf, qpuWidthOf,
} from '../../src/hologram.ts'
import {
  qpuNavOf, qpuSearchIndexOf, qpuSearchOf, qpuSidebarMapOf, qpuViteDoorsOf,
  type ChromeSearch, type ChromeSearchFilter,
} from '../../src/chrome.ts'
import { qpuCompareHolds, qpuCompareOf } from '../../src/metrics.ts'
import { qpuOgDocOf, qpuOgOf } from '../../src/og.ts'
import { qpuRoutesOf, qpuSeoOf } from '../../src/seo.ts'
import { QPU_PAYLOAD_API } from '../../src/firmware.ts'
import { qpuUnrealEngineOf } from '../../src/engine.ts'
import { qpuUnrealScanOf } from '../../src/scan.ts'
import { qpuUnrealTradingOf } from '../../src/trading.ts'
import { qpuUnrealHardwareOf } from '../../src/hardware.ts'
import { qpuUnrealTheoremsOf } from '../../src/theorems.ts'
import { qpuUnrealAxiomsOf } from '../../src/axioms.ts'
import { qpuUnrealStandingOf } from '../../src/standing.ts'
import { qpuUnrealExperienceOf } from '../../src/experience.ts'
import { qpuUnrealLiveOf } from '../../src/live.ts'
import { qpuUnrealEventsOf } from '../../src/events.ts'
import { qpuUnrealBootOf } from '../../src/boot.ts'
import { qpuUnrealTranslatorOf } from '../../src/translator.ts'

export type HologramData = ReturnType<typeof loadHologramOf>

declare const data: HologramData
export { data }

/** payload.find — VitePress defineLoader occupies Payload CRUD. */
export function loadHologramOf() {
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
  const axioms = qpuUnrealAxiomsOf()
  const standing = qpuUnrealStandingOf()
  const engine = qpuUnrealEngineOf()
  const scan = qpuUnrealScanOf()
  const trading = qpuUnrealTradingOf()
  const experience = qpuUnrealExperienceOf()
  const live = qpuUnrealLiveOf(0)
  const events = qpuUnrealEventsOf()
  const boot = qpuUnrealBootOf()
  const translator = qpuUnrealTranslatorOf()
  const readings: Record<string, unknown> = {
    '/seat': seat,
    '/width': width,
    '/hologram': { ...hologram, superpositions, chip },
    '/chip': chip,
    '/merkaba': chip,
    '/gateways': {
      ...hardware,
      neighbours: gateways.length,
      gateways,
      holds: qpuGatewaysHolds(gateways),
    },
    '/hardware': hardware,
    '/capacity': hardware,
    '/theorems': theorems,
    '/cited': theorems,
    '/axioms': axioms,
    '/wings': axioms,
    '/standing': standing,
    '/census': standing,
    '/engine': engine,
    '/docs': engine,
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
  }
  for (const g of gateways) {
    readings[`/face/${g.face}`] = { ...g, superposition: superpositions[g.face], holds: true }
  }
  const seo = Object.fromEntries(qpuRoutesOf().map((r) => {
    const doc = qpuOgDocOf({ title: r.title, description: r.description })
    return [r.path, qpuSeoOf(r.path, doc)]
  }))
  return {
    find,
    api: QPU_PAYLOAD_API.vitepress,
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
    og,
    readings,
    seo,
  }
}

export const searchOf = (q: string, filter: ChromeSearchFilter = {}): ChromeSearch =>
  qpuSearchOf(q, filter)

export default defineLoader({
  watch: [
    '../../src/hologram.ts', '../../src/chrome.ts', '../../src/firmware.ts',
    '../../src/engine.ts', '../../src/scan.ts', '../../src/trading.ts', '../../src/hardware.ts',
    '../../src/theorems.ts', '../../src/axioms.ts', '../../src/standing.ts',
    '../../src/experience.ts', '../../src/live.ts', '../../src/events.ts', '../../src/boot.ts', '../../src/translator.ts',
  ],
  load: loadHologramOf,
})
