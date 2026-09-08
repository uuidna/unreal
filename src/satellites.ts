// satellites — named uuidna.com hosts this worker occupies. One row each, no wildcard.
// Adding a host is adding a row. Chrome match is exact and/or prefix; never steal reserved doors.
// Census asserts URL shape on the named host, not a live HTTP 200. Hardware QPU lane stays empty.
import { qpuUnrealCdnOf } from './cdn.js'
import { qpuUnrealAuthOf } from './auth.js'
import { qpuUnrealChatOf } from './chat.js'
import { qpuUnrealMailOf } from './mail.js'
import { qpuUnrealImagineOf } from './imagine.js'
import { qpuUnrealLedgerOf } from './ledger.js'
import { qpuUnrealKernelOf } from './kernel.js'
import { qpuUnrealNextOf } from './next.js'
import { qpuUnrealRadioOf } from './radio.js'
import { qpuUnrealCalcOf } from './calc.js'
import { qpuUnrealInvoluteOf } from './involute.js'
import { qpuUnrealLifeOf } from './life.js'
import { qpuUnrealLinuxOf } from './linux.js'
import { qpuUnrealGoldOf } from './gold.js'
import { qpuUnrealAnalyzeOf } from './analyze.js'
import { qpuUnrealResearchOf } from './research.js'
import { qpuUnrealMeasureOf } from './measure.js'
import { qpuUnrealIOf } from './i.js'
import { qpuUnrealOsOf } from './os.js'

export interface SatelliteChrome {
  /** Path equals one of these. Use for prefixes that would steal a reserved door. */
  readonly exact?: readonly string[]
  /** Path starts with one of these. Never a prefix of a reserved door. */
  readonly prefixes?: readonly string[]
}

export interface Satellite {
  readonly id: string
  readonly host: string
  readonly path: string
  readonly alias: string
  readonly kind: string
  readonly product: string
  readonly empty: string
  readonly tools: readonly [string, string]
  readonly nav: string
  readonly search: string
  readonly title: string
  readonly description: string
  readonly aliasTitle: string
  readonly aliasDescription: string
  readonly chrome: SatelliteChrome
  readonly of: () => { kind: string; holds: boolean; product: string }
}

/** Named-host occupancy. One licence per host. Chrome must not steal reserved doors. */
export const SATELLITES: readonly Satellite[] = [
  {
    id: 'cdn', host: 'cdn.uuidna.com', path: '/cdn', alias: '/cache', kind: 'cdn',
    product: 'Unreal CDN', empty: 'origin', tools: ['qpu_cdn', 'qpu_cache'],
    nav: 'CDN', search: 'unreal cdn origin empty cdn.uuidna.com',
    title: 'Unreal CDN — origin empty',
    description: 'Fourteen CDN edges, eight cdn.uuidna.com tiles, five push methods. Origin empty. Named host, one licence, no wildcard. Occupancy of the origin, not a cached byte.',
    aliasTitle: 'QPU cache — same reading as /cdn',
    aliasDescription: 'Same Unreal CDN reading as /cdn. Fourteen edges, eight cdn.uuidna.com tiles. Origin empty. Scale stays at /scale. Icons stay at /icons.',
    chrome: { prefixes: ['/cdn', '/cache'] }, of: qpuUnrealCdnOf,
  },
  {
    id: 'auth', host: 'auth.uuidna.com', path: '/auth', alias: '/session', kind: 'auth',
    product: 'Unreal auth', empty: 'session', tools: ['qpu_auth', 'qpu_session'],
    nav: 'Auth', search: 'unreal auth session empty auth.uuidna.com',
    title: 'Unreal auth — session empty',
    description: 'Fourteen auth claims, eight auth.uuidna.com tiles, five challenge methods. Session empty. Named host, one licence, no wildcard. Occupancy of the session, not a signed-in user.',
    aliasTitle: 'QPU session — same reading as /auth',
    aliasDescription: 'Same Unreal auth reading as /auth. Fourteen claims, eight auth.uuidna.com tiles. Session empty. Seat stays at /seat. Author stays at /author.',
    chrome: { exact: ['/auth'], prefixes: ['/session'] }, of: qpuUnrealAuthOf,
  },
  {
    id: 'chat', host: 'chat.uuidna.com', path: '/chat', alias: '/room', kind: 'chat',
    product: 'Unreal chat', empty: 'room', tools: ['qpu_chat', 'qpu_room'],
    nav: 'Chat', search: 'unreal chat room empty chat.uuidna.com',
    title: 'Unreal chat — room empty',
    description: 'Fourteen chat rooms, eight chat.uuidna.com tiles, five join methods. Room empty. Named host, one licence, no wildcard. Occupancy of the room, not a live transcript.',
    aliasTitle: 'QPU room — same reading as /chat',
    aliasDescription: 'Same Unreal chat reading as /chat. Fourteen rooms, eight chat.uuidna.com tiles. Room empty. Message stays at /message. MCP stays at /mcp.',
    chrome: { prefixes: ['/chat', '/room'] }, of: qpuUnrealChatOf,
  },
  {
    id: 'mail', host: 'mail.uuidna.com', path: '/mail', alias: '/post', kind: 'mail',
    product: 'Unreal mail', empty: 'mailbox', tools: ['qpu_mail', 'qpu_post'],
    nav: 'Mail', search: 'unreal mail mailbox empty mail.uuidna.com',
    title: 'Unreal mail — mailbox empty',
    description: 'Fourteen mail boxes, eight mail.uuidna.com tiles, five enqueue methods. Mailbox empty. Named host, one licence, no wildcard. Occupancy of the mailbox, not a delivered letter.',
    aliasTitle: 'QPU post — same reading as /mail',
    aliasDescription: 'Same Unreal mail reading as /mail. Fourteen boxes, eight mail.uuidna.com tiles. Mailbox empty. Message stays at /message. Manual stays at /manual.',
    chrome: { exact: ['/mail'], prefixes: ['/post'] }, of: qpuUnrealMailOf,
  },
  {
    id: 'imagine', host: 'imagine.uuidna.com', path: '/imagine', alias: '/vision', kind: 'imagine',
    product: 'Unreal imagine', empty: 'frame', tools: ['qpu_imagine', 'qpu_vision'],
    nav: 'Imagine', search: 'unreal imagine frame empty imagine.uuidna.com',
    title: 'Unreal imagine — frame empty',
    description: 'Fourteen imagine frames, eight imagine.uuidna.com tiles, five prompt methods. Frame empty. Named host, one licence, no wildcard. Occupancy of the frame, not a rendered image.',
    aliasTitle: 'QPU vision — same reading as /imagine',
    aliasDescription: 'Same Unreal imagine reading as /imagine. Fourteen frames, eight imagine.uuidna.com tiles. Frame empty. Art stays at /art. OG stays at /og.',
    chrome: { prefixes: ['/imagine', '/vision'] }, of: qpuUnrealImagineOf,
  },
  {
    id: 'ledger', host: 'audit.uuidna.com', path: '/audit', alias: '/ledger', kind: 'ledger',
    product: 'Unreal named audit', empty: 'ledger', tools: ['qpu_ledger', 'qpu_books'],
    nav: 'Ledger', search: 'unreal named audit ledger empty audit.uuidna.com',
    title: 'Unreal named audit — ledger empty',
    description: 'Fourteen ledger faces, eight audit.uuidna.com tiles, five attest methods. Ledger empty. Named host, one licence, no wildcard. Occupancy of the ledger, not a closed book.',
    aliasTitle: 'QPU ledger — same reading as /audit',
    aliasDescription: 'Same Unreal named audit reading as /audit. Fourteen faces, eight audit.uuidna.com tiles. Ledger empty. Insights stay at /insights. MCP qpu_audit stays the SEO census.',
    chrome: { exact: ['/audit'], prefixes: ['/ledger'] }, of: qpuUnrealLedgerOf,
  },
  {
    id: 'kernel', host: 'uuidna.com', path: '/uuidna', alias: '/kernel', kind: 'kernel',
    product: 'Unreal uuidna', empty: 'apex', tools: ['qpu_uuidna', 'qpu_kernel'],
    nav: 'uuidna', search: 'unreal uuidna apex empty uuidna.com',
    title: 'Unreal uuidna — apex empty',
    description: 'Fourteen kernel faces, eight uuidna.com tiles, five cite methods. Apex empty. Apex uuidna.com stays the kernel. Occupancy of the apex, not a minted theorem.',
    aliasTitle: 'QPU kernel — same reading as /uuidna',
    aliasDescription: 'Same Unreal uuidna reading as /uuidna. Fourteen faces, eight uuidna.com tiles. Apex empty. Theorems stay at /theorems. This package does not mint keys.',
    chrome: { prefixes: ['/uuidna', '/kernel'] }, of: qpuUnrealKernelOf,
  },
  {
    id: 'next', host: 'next.uuidna.com', path: '/next', alias: '/canary', kind: 'next',
    product: 'Unreal next', empty: 'canary', tools: ['qpu_next', 'qpu_canary'],
    nav: 'Next', search: 'unreal next canary empty next.uuidna.com',
    title: 'Unreal next — canary empty',
    description: 'Fourteen next lanes, eight next.uuidna.com tiles, five preview methods. Canary empty. Named host, one licence, no wildcard. Occupancy of the canary, not a shipped release.',
    aliasTitle: 'QPU canary — same reading as /next',
    aliasDescription: 'Same Unreal next reading as /next. Fourteen lanes, eight next.uuidna.com tiles. Canary empty. Realize stays at /realize. Releases stay at /releases.',
    chrome: { prefixes: ['/next', '/canary'] }, of: qpuUnrealNextOf,
  },
  {
    id: 'radio', host: 'radio.uuidna.com', path: '/radio', alias: '/broadcast', kind: 'radio',
    product: 'Unreal radio', empty: 'tuner', tools: ['qpu_radio', 'qpu_broadcast'],
    nav: 'Radio', search: 'unreal radio tuner empty radio.uuidna.com',
    title: 'Unreal radio — tuner empty',
    description: 'Fourteen radio bands, eight radio.uuidna.com tiles, five tune methods. Tuner empty. Named host, one licence, no wildcard. Occupancy of the tuner, not a live broadcast.',
    aliasTitle: 'QPU broadcast — same reading as /radio',
    aliasDescription: 'Same Unreal radio reading as /radio. Fourteen bands, eight radio.uuidna.com tiles. Tuner empty. Music stays at /music. Speech stays at /speech.',
    chrome: { prefixes: ['/radio', '/broadcast'] }, of: qpuUnrealRadioOf,
  },
  {
    id: 'calc', host: 'calc.uuidna.com', path: '/calc', alias: '/compute', kind: 'calc',
    product: 'Unreal calc', empty: 'pad', tools: ['qpu_calc', 'qpu_compute'],
    nav: 'Calc', search: 'unreal calc pad empty calc.uuidna.com',
    title: 'Unreal calc — pad empty',
    description: 'Fourteen calc pads, eight calc.uuidna.com tiles, five add methods. Pad empty. Named host, one licence, no wildcard. Occupancy of the pad, not a computed result.',
    aliasTitle: 'QPU compute — same reading as /calc',
    aliasDescription: 'Same Unreal calc reading as /calc. Fourteen pads, eight calc.uuidna.com tiles. Pad empty. Math stays at /math. Metrics stay at /metrics. Releases stay at /releases.',
    chrome: { prefixes: ['/calc', '/compute'] }, of: qpuUnrealCalcOf,
  },
  {
    id: 'involute', host: 'involute.uuidna.com', path: '/involute', alias: '/gear', kind: 'involute',
    product: 'Unreal involute', empty: 'tooth', tools: ['qpu_involute', 'qpu_gear'],
    nav: 'Involute', search: 'unreal involute tooth empty involute.uuidna.com',
    title: 'Unreal involute — tooth empty',
    description: 'Fourteen involute teeth, eight involute.uuidna.com tiles, five mesh methods. Tooth empty. Named host, one licence, no wildcard. Occupancy of the tooth, not a meshed gear.',
    aliasTitle: 'QPU gear — same reading as /involute',
    aliasDescription: 'Same Unreal involute reading as /involute. Fourteen teeth, eight involute.uuidna.com tiles. Tooth empty. Involution stays at /involution. Experience stays at /experience.',
    chrome: { exact: ['/involute'], prefixes: ['/gear'] }, of: qpuUnrealInvoluteOf,
  },
  {
    id: 'life', host: 'life.uuidna.com', path: '/life', alias: '/creature', kind: 'life',
    product: 'Unreal life', empty: 'creature', tools: ['qpu_life', 'qpu_creature'],
    nav: 'Life', search: 'unreal life creature empty life.uuidna.com',
    title: 'Unreal life — creature empty',
    description: 'Fourteen life creatures, eight life.uuidna.com tiles, five spawn methods. Creature empty. Named host, one licence, no wildcard. Occupancy of the creature, not a spawned pawn.',
    aliasTitle: 'QPU creature — same reading as /life',
    aliasDescription: 'Same Unreal life reading as /life. Fourteen creatures, eight life.uuidna.com tiles. Creature empty. Live stays at /live. Human stays at /human. Player stays at /player.',
    chrome: { prefixes: ['/life', '/creature'] }, of: qpuUnrealLifeOf,
  },
  {
    id: 'linux', host: 'linux.uuidna.com', path: '/linux', alias: '/uname', kind: 'linux',
    product: 'Unreal linux', empty: 'root', tools: ['qpu_linux', 'qpu_uname'],
    nav: 'Linux', search: 'unreal linux root empty linux.uuidna.com',
    title: 'Unreal linux — root empty',
    description: 'Fourteen linux distros, eight linux.uuidna.com tiles, five uname methods. Root empty. Named host, one licence, no wildcard. Occupancy of the root, not a booted kernel.',
    aliasTitle: 'QPU uname — same reading as /linux',
    aliasDescription: 'Same Unreal linux reading as /linux. Fourteen distros, eight linux.uuidna.com tiles. Root empty. Kernel stays at /kernel. Boot stays at /boot. uuidna stays at /uuidna.',
    chrome: { prefixes: ['/linux', '/uname'] }, of: qpuUnrealLinuxOf,
  },
  {
    id: 'gold', host: 'mine.uuidna.com', path: '/gold', alias: '/ore', kind: 'gold',
    product: 'Unreal gold', empty: 'vein', tools: ['qpu_gold', 'qpu_ore'],
    nav: 'Gold', search: 'unreal gold vein empty mine.uuidna.com',
    title: 'Unreal gold — vein empty',
    description: 'Fourteen gold veins, eight mine.uuidna.com tiles, five assay methods. Vein empty. Named host, one licence, no wildcard. Occupancy of the vein, not a minted coin. Door is /gold, never prefix /mine.',
    aliasTitle: 'QPU ore — same reading as /gold',
    aliasDescription: 'Same Unreal gold reading as /gold. Fourteen veins, eight mine.uuidna.com tiles. Vein empty. Graph stays at /graph. Ledger stays at /audit. Millennium stays at /millennium.',
    chrome: { prefixes: ['/gold', '/ore'] }, of: qpuUnrealGoldOf,
  },
  {
    id: 'analyze', host: 'analyze.uuidna.com', path: '/analyze', alias: '/probe', kind: 'analyze',
    product: 'Unreal analyze', empty: 'probe', tools: ['qpu_analyze', 'qpu_probe'],
    nav: 'Analyze', search: 'unreal analyze probe empty analyze.uuidna.com',
    title: 'Unreal analyze — probe empty',
    description: 'Fourteen analyze probes, eight analyze.uuidna.com tiles, five probe methods. Probe empty. Named host, one licence, no wildcard. Occupancy of the probe, not a captured trace.',
    aliasTitle: 'QPU probe — same reading as /analyze',
    aliasDescription: 'Same Unreal analyze reading as /analyze. Fourteen probes, eight analyze.uuidna.com tiles. Probe empty. Insights stay at /insights. Ledger stays at /audit. Metrics stay at /metrics.',
    chrome: { prefixes: ['/analyze', '/probe'] }, of: qpuUnrealAnalyzeOf,
  },
  {
    id: 'research', host: 'research.uuidna.com', path: '/research', alias: '/lab', kind: 'research',
    product: 'Unreal research', empty: 'lab', tools: ['qpu_research', 'qpu_lab'],
    nav: 'Research', search: 'unreal research lab empty research.uuidna.com',
    title: 'Unreal research — lab empty',
    description: 'Fourteen research labs, eight research.uuidna.com tiles, five cite methods. Lab empty. Named host, one licence, no wildcard. Occupancy of the lab, not a minted theorem.',
    aliasTitle: 'QPU lab — same reading as /research',
    aliasDescription: 'Same Unreal research reading as /research. Fourteen labs, eight research.uuidna.com tiles. Lab empty. Paper stays at /paper. Theorems stay at /theorems. Academy stays at /academy.',
    chrome: { prefixes: ['/research', '/lab'] }, of: qpuUnrealResearchOf,
  },
  {
    id: 'measure', host: 'measure.uuidna.com', path: '/measure', alias: '/gauge', kind: 'measure',
    product: 'Unreal measure', empty: 'gauge', tools: ['qpu_measure', 'qpu_gauge'],
    nav: 'Measure', search: 'unreal measure gauge empty measure.uuidna.com',
    title: 'Unreal measure — gauge empty',
    description: 'Fourteen measure gauges, eight measure.uuidna.com tiles, five gauge methods. Gauge empty. Named host, one licence, no wildcard. Occupancy of the gauge, not a recorded metric. Alias is /gauge, never /meter.',
    aliasTitle: 'QPU gauge — same reading as /measure',
    aliasDescription: 'Same Unreal measure reading as /measure. Fourteen gauges, eight measure.uuidna.com tiles. Gauge empty. Metrics stay at /metrics. Perf stays at /perf. Analyze stays at /analyze.',
    chrome: { prefixes: ['/measure', '/gauge'] }, of: qpuUnrealMeasureOf,
  },
  {
    id: 'i', host: 'i.uuidna.com', path: '/i', alias: '/iota', kind: 'i',
    product: 'Unreal i', empty: 'iota', tools: ['qpu_i', 'qpu_iota'],
    nav: 'I', search: 'unreal i iota empty i.uuidna.com',
    title: 'Unreal i — iota empty',
    description: 'Fourteen i iotas, eight i.uuidna.com tiles, five name methods. Iota empty. Named host, one licence, no wildcard. Occupancy of the iota, not a filled identity. Chrome must not startsWith /i.',
    aliasTitle: 'QPU iota — same reading as /i',
    aliasDescription: 'Same Unreal i reading as /i. Fourteen iotas, eight i.uuidna.com tiles. Iota empty. Icons stay at /icons. Insights stay at /insights. Imagine stays at /imagine. Involution stays at /involution.',
    chrome: { exact: ['/i'], prefixes: ['/iota'] }, of: qpuUnrealIOf,
  },
  {
    id: 'os', host: 'os.uuidna.com', path: '/install', alias: '/iso', kind: 'os',
    product: 'Unreal os', empty: 'iso', tools: ['qpu_os', 'qpu_iso'],
    nav: 'Install', search: 'unreal os install empty os.uuidna.com',
    title: 'Unreal os — iso empty',
    description: 'Fourteen os images, eight os.uuidna.com tiles, five install methods. Iso empty. Named host, one licence, no wildcard. Occupancy of the iso, not a written disk. Door is /install.',
    aliasTitle: 'QPU iso — same reading as /install',
    aliasDescription: 'Same Unreal os reading as /install. Fourteen images, eight os.uuidna.com tiles. Iso empty. Boot stays at /boot. Linux stays at /linux. Kernel stays at /kernel.',
    chrome: { prefixes: ['/install', '/iso'] }, of: qpuUnrealOsOf,
  },
]

export const satelliteOccupies = (raw: string): boolean =>
  SATELLITES.some((s) =>
    (s.chrome.exact?.some((p) => raw === p) ?? false) ||
    (s.chrome.prefixes?.some((p) => raw.startsWith(p)) ?? false))

export const satelliteByPath = (pathname: string): Satellite | undefined =>
  SATELLITES.find((s) => s.path === pathname || s.alias === pathname)

export const satelliteByHost = (hostname: string): Satellite | undefined => {
  const host = hostname.toLowerCase().replace(/\.$/, '')
  return SATELLITES.find((s) => s.host === host)
}

/** Outer experience isolate. Fuse stays uuidna.com. Inner stays qpu. Kernel row is a reading, never a bind. */
export const OUTER_SERVICE = 'uuidna-unreal'
export const INNER_SERVICE = 'uuidna-qpu'
export const FUSE_SERVICE = 'uuidna'
export const OUTER_ENGINE_HOST = 'engine.uuidna.com'
export const OUTER_INVOLUTION_HOST = 'involution.uuidna.com'
export const OUTER_HOLOGRAM_HOST = 'unreal.uuidna.com'

export const satelliteBindHostsOf = (): readonly string[] => {
  const hosts = [
    OUTER_HOLOGRAM_HOST,
    OUTER_ENGINE_HOST,
    OUTER_INVOLUTION_HOST,
    ...SATELLITES.filter((s) => s.id !== 'kernel').map((s) => s.host),
  ]
  return [...new Set(hosts)]
}

export const satelliteDoorsOf = (): readonly string[] =>
  SATELLITES.flatMap((s) => [s.path, s.alias])

export const satelliteNavOf = (): readonly { text: string; link: string }[] =>
  SATELLITES.map((s) => ({ text: s.nav, link: s.path }))

export const satelliteSearchOf = (): readonly { kind: 'door'; text: string; link: string }[] =>
  SATELLITES.map((s) => ({ kind: 'door' as const, text: s.search, link: s.path }))

export const satelliteEndpointsOf = (): Record<string, string> =>
  Object.fromEntries(SATELLITES.flatMap((s) => [
    [s.path, `${s.product} — ${s.empty} empty on ${s.host}`],
    [s.alias, `same reading as ${s.path}`],
  ]))

export const satelliteReadingsOf = (): readonly string[] => SATELLITES.map((s) => s.id)

export const satelliteSeoOf = (): readonly {
  path: string; kind: 'reading'; jsonAlternate: true; title: string; description: string
}[] =>
  SATELLITES.flatMap((s) => [
    { path: s.path, kind: 'reading' as const, jsonAlternate: true as const, title: s.title, description: s.description },
    { path: s.alias, kind: 'reading' as const, jsonAlternate: true as const, title: s.aliasTitle, description: s.aliasDescription },
  ])

export const satelliteSessionOf = (): readonly {
  path: string; alias: string; kind: string; tools: readonly string[]; use: string
}[] =>
  SATELLITES.map((s) => ({ path: s.path, alias: s.alias, kind: s.kind, tools: s.tools, use: s.id }))

export const satelliteMcpOf = (): readonly {
  name: string; description: string; inputSchema: { type: 'object'; properties: Record<string, never> }; run: () => unknown
}[] =>
  SATELLITES.flatMap((s) => [
    { name: s.tools[0], description: s.description, inputSchema: { type: 'object' as const, properties: {} }, run: s.of },
    { name: s.tools[1], description: `Same reading as ${s.tools[0]}.`, inputSchema: { type: 'object' as const, properties: {} }, run: s.of },
  ])

export const satelliteHostsOf = (): readonly string[] =>
  [...new Set(SATELLITES.map((s) => s.host))]

export const satelliteHolds = (): boolean => {
  const bind = satelliteBindHostsOf()
  const gold = SATELLITES.find((s) => s.id === 'gold')
  return (
    SATELLITES.length > 0 &&
    SATELLITES.every((s) => s.host.includes('.') && !s.host.includes('*') && !s.host.startsWith('www.')) &&
    SATELLITES.every((s) => s.of().kind === s.kind && s.of().holds === true) &&
    SATELLITES.every((s) => s.description.length >= 40 && s.aliasDescription.length >= 40) &&
    new Set(SATELLITES.map((s) => s.id)).size === SATELLITES.length &&
    new Set(SATELLITES.flatMap((s) => [s.path, s.alias])).size === SATELLITES.length * 2 &&
    new Set(SATELLITES.flatMap((s) => [...s.tools])).size === SATELLITES.length * 2 &&
    !SATELLITES.some((s) => s.chrome.prefixes?.some((p) =>
      p === '/i' || p === '/mine' || p.startsWith('/mine') || p === '/meter' || p.startsWith('/meter'))) &&
    SATELLITES.every((s) => s.host !== 'millennium.uuidna.com' && s.host !== 'clay.uuidna.com') &&
    SATELLITES.find((s) => s.id === 'kernel')?.host === 'uuidna.com' &&
    gold?.host === 'mine.uuidna.com' &&
    !bind.includes('uuidna.com') &&
    !bind.includes('qpu.uuidna.com') &&
    !bind.some((h) => h.startsWith('www.')) &&
    bind.includes(OUTER_ENGINE_HOST) &&
    bind.includes(OUTER_INVOLUTION_HOST)
  )
}
