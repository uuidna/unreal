// seed — one payload.find for the occupancy VitePress hologram. Widgets stay off payload.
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
import { qpuRoutesOf, qpuSeoOf } from './seo.js'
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

/** One occupancy seed. VitePress defineLoader occupies this find. Occupancy 404s /pwa. Widgets payload stays false. */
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
    QPU_PAYLOAD_API.vitepress === 'loader' &&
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
    api: QPU_PAYLOAD_API.vitepress,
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
  s.api === 'loader' &&
  s.host === QPU_HOST &&
  s.veFaces === VE_FACES &&
  s.seat.seat === 'empty' &&
  !('/pwa' in s.readings) &&
  !('/config' in s.readings) &&
  (s.readings['/widgets'] as { payload: boolean }).payload === false &&
  (s.readings['/solutions'] as { holds: boolean; cancer: { forming: boolean } }).holds === true &&
  (s.readings['/solutions'] as { cancer: { forming: boolean } }).cancer.forming === false
