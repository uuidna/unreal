// seo — per-route discoverability. Canonical, OG (property=), JSON-LD, sitemap, robots.
// Desk wiring. Does not mint theorem keys or uuidna handles.
import { ORCID, UUIDNA_DOI, UUIDNA_DOI_URL } from './standing.js'
import { DONATE_URL, QPU_HOST, QPU_POINTS, VE_FACES, donateUrl, qpuFacesOf, qpuHologramOf, qpuSeatOf } from './hologram.js'
import { qpuOgOf } from './og.js'

export type HeadTuple = [string, Record<string, string>] | [string, Record<string, string>, string]

export type SeoKind = 'home' | 'reading' | 'paper' | 'manual' | 'author' | 'face' | 'gone'

export interface SeoRoute {
  path: string
  title: string
  description: string
  kind: SeoKind
  jsonAlternate: boolean
}

export interface QpuSeo {
  route: string
  canonical: string
  title: string
  description: string
  keywords: string[]
  kind: SeoKind
  jsonLd: Record<string, unknown>
  head: HeadTuple[]
}

const ORIGIN = `https://${QPU_HOST}`
const LICENSE = 'https://creativecommons.org/licenses/by-nc-nd/4.0/'
const AUTHOR = 'Tsvetan Rouschev'
const KEYWORDS = [
  'QPU',
  'quantum processing unit',
  'quantum computing',
  'quantum computer',
  'quantum supremacy',
  'Qiskit',
  'Cirq',
  'qubit',
  'BindingPoint',
  'hologram',
  'vector equilibrium',
  'merkaba',
  'rosette',
  'uuidna',
  'Revolut',
] as const

const xmlEscape = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const routeOf = (path: string): string => {
  const p = path.trim() || '/'
  if (p === '/' || p === '') return '/'
  return p.replace(/\/+$/, '')
}

const person = () => ({
  '@type': 'Person',
  name: AUTHOR,
  identifier: `https://orcid.org/${ORCID}`,
  email: 'ceccec@psg.bg',
  url: `${ORIGIN}/author`,
  sameAs: [
    `https://orcid.org/${ORCID}`,
    DONATE_URL,
    'https://github.com/ceccec',
  ],
})

const donateAction = (canonical: string) => ({
  '@type': 'DonateAction',
  name: 'Captain coins',
  target: donateUrl(canonical),
  recipient: person(),
})

const revolutHead = (canonical: string): HeadTuple[] => [
  ['link', { rel: 'payment', href: donateUrl(canonical) }],
  ['link', { rel: 'me', href: DONATE_URL }],
  ['meta', { name: 'funding', content: DONATE_URL }],
  ['meta', { name: 'citation_funding_url', content: DONATE_URL }],
  ['meta', { property: 'og:see_also', content: DONATE_URL }],
]

const ogHead = (): HeadTuple[] => {
  const og = qpuOgOf()
  return [
    ['meta', { property: 'og:image', content: og.href }],
    ['meta', { property: 'og:image:width', content: String(og.width) }],
    ['meta', { property: 'og:image:height', content: String(og.height) }],
    ['meta', { property: 'og:image:type', content: og.type }],
    ['meta', { property: 'og:image:alt', content: og.alt }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: og.href }],
    ['meta', { name: 'twitter:image:alt', content: og.alt }],
    ['link', { rel: 'image_src', href: og.href }],
  ]
}

const ogImageLd = () => {
  const og = qpuOgOf()
  return {
    '@type': 'ImageObject',
    url: og.href,
    contentUrl: og.href,
    width: og.width,
    height: og.height,
    encodingFormat: og.type,
    caption: og.alt,
  }
}

export const qpuRoutesOf = (): SeoRoute[] => {
  const h = qpuHologramOf()
  const seat = qpuSeatOf()
  const points = QPU_POINTS.join(' ')
  const routes: SeoRoute[] = [
    {
      path: '/',
      kind: 'home',
      jsonAlternate: true,
      title: 'QPU — three readings, one machine',
      description: `Quantum processing unit as three JSON and HTML readings. Seat ${seat.seat}. Width ${points}. Hologram ${h.veFaces} faces × ${h.veFaces} reflections.`,
    },
    {
      path: '/seat',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU seat — empty',
      description: `The QPU lane is ${seat.seat} and admits ${seat.admits}. A named hole, not a dispatched chip.`,
    },
    {
      path: '/width',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU width — BindingPoint pentagram',
      description: `Width is the smallest of ${points}. A fan-out runs as wide as the binding point and no wider.`,
    },
    {
      path: '/hologram',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU hologram — 14 × 14 reflections',
      description: `Sealed planes foundation ${h.foundation}, debit ${h.debit}, credit ${h.credit}, pentagram ${h.pentagram}, fold ${h.fold}, octet ${h.octet}, VE ${h.veFaces}. Each of ${VE_FACES} superpositions has ${VE_FACES} reflections.`,
    },
    {
      path: '/chip',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU novelty chip — merkaba fusion',
      description: 'Two counter-rotating 7-ray rosettes fused at void 0. CPU and GPU self-balance. Hardware QPU lane stays empty.',
    },
    {
      path: '/merkaba',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU merkaba — two tetrahedra, two rosettes',
      description: 'Eight handle tiles as two tetrahedra of four vertices. Clockwise and counterclockwise ℤ/7 walks share residue 0.',
    },
    {
      path: '/metrics',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU metrics — formula vs peer',
      description: 'Comparable constructor identities. Every formula column must match its peer column.',
    },
    {
      path: '/speed',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU speed — constructor occupancy vs 2^n',
      description: 'How fast this worker occupies 2^n. Every finite IEEE rung is walked, including 2^48 and 2^128. Seat stays empty.',
    },
    {
      path: '/fractal',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU fractal — fused hologram at every scale',
      description: 'Pentagram stroke, hologram planes, fourteen faces × fourteen reflections, every provider folder, every serverless lane. Chip stays empty.',
    },
    {
      path: '/scale',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU scale — all serverless',
      description: 'Multiple workers may scale over MCP, WebSockets, SSE, queues, Durable Objects, functions, Lambda, and every fused fetch/run/send lane.',
    },
    {
      path: '/unreal',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal QPU Engine — Pixel Streaming the hologram',
      description: 'Fourteen Epic plugin categories, eight engine.uuidna.com tiles, five play contexts, four Pixel Streaming tracks. UnrealEditor empty on engine.uuidna.com. VitePress is invisible firmware.',
    },
    {
      path: '/engine',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU engine — VitePress firmware, editor empty',
      description: 'Same Unreal QPU Engine reading as /unreal. Eight engine.uuidna.com tiles on the handle. WebBrowserWidget opens https://unreal.uuidna.com. Hardware QPU lane stays empty.',
    },
    {
      path: '/experience',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU experience — inner and outer rotors',
      description: 'Inner CPU clockwise and outer GPU counterclockwise are one involution. Glow 8×3=24 and 8×8=64. Both fuse at residue 0.',
    },
    {
      path: '/academy',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal Academy — pupil empty',
      description: 'Fourteen plugin-face courses, eight Epic certificate tiles, five educator methods, four professional tracks. Pupil empty. VitePress firmware invisible.',
    },
    {
      path: '/school',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU school — same reading as /academy',
      description: 'Same Unreal Academy reading as /academy. Fourteen courses, eight certificates. Pupil empty. Hardware QPU lane stays empty.',
    },
    {
      path: '/millennium',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal millennium solutions — solved empty',
      description: 'Seven Clay problems times two coins occupy fourteen VE faces. Solved is the captain listed on claymath.org. Hardware QPU lane stays empty.',
    },
    {
      path: '/clay',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU clay — same reading as /millennium',
      description: 'Same Unreal millennium solutions reading as /millennium. Seven instances. Solved empty until Clay lists the captain.',
    },
    {
      path: '/poems',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal combinatorial book — verse empty',
      description: 'Fourteen lines times ten sonnets occupy 10^14 seats. Wikipedia census on the handle. Verse empty. Hardware QPU lane stays empty.',
    },
    {
      path: '/sonnet',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU sonnet — same reading as /poems',
      description: 'Same Unreal combinatorial book reading as /poems. Fourteen lines, ten sonnets. Verse empty. Hardware QPU lane stays empty.',
    },
    {
      path: '/apps',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal apps — studio empty',
      description: 'Fourteen sample templates, eight Epic product tiles, five cook methods, four family tracks. Studio empty. Hardware QPU lane stays empty.',
    },
    {
      path: '/products',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU products — same reading as /apps',
      description: 'Same Unreal apps reading as /apps. Fourteen templates, eight Epic product tiles. Studio empty. Hardware QPU lane stays empty.',
    },
    {
      path: '/mapping',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal bindings — mapper empty',
      description: 'Fourteen Enhanced Input triggers, eight Epic documentation tiles, five mapping methods, four device tracks. Mapper empty. Hardware QPU lane stays empty.',
    },
    {
      path: '/input',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU input — same reading as /mapping',
      description: 'Same Unreal bindings reading as /mapping. Fourteen triggers, eight Epic docs. Mapper empty. The fused provider census stays at /bindings.',
    },
    {
      path: '/releases',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal releases — channel empty',
      description: 'Fourteen named UE5 features, eight Epic release-note tiles, five cite methods, four channel tracks. Channel empty. Hardware QPU lane stays empty.',
    },
    {
      path: '/versions',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU versions — same reading as /releases',
      description: 'Same Unreal releases reading as /releases. Fourteen features, eight UE5.0–5.7 notes. Channel empty. Hardware QPU lane stays empty.',
    },
    {
      path: '/theorems',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal theorems — mint empty',
      description: 'Fourteen sealed uuidna keys on plugin faces, eight live theorem tiles, five cite methods, four axiom tracks. Mint empty. This package does not mint keys.',
    },
    {
      path: '/cited',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU cited — same reading as /theorems',
      description: 'Same Unreal theorems reading as /theorems. Fourteen sealed keys, eight uuidna.com tiles. Mint empty. Hardware QPU lane stays empty.',
    },
    {
      path: '/axioms',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal axioms — axiom empty',
      description: 'Fourteen Lean wings on plugin faces, eight live /lean tiles, five audit methods, four kernel tracks. Axiom empty. The kernel is axiom-free; this worker adds none.',
    },
    {
      path: '/wings',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU wings — same reading as /axioms',
      description: 'Same Unreal axioms reading as /axioms. Fourteen .lean files, eight uuidna.com/lean tiles. Axiom empty. Hardware QPU lane stays empty.',
    },
    {
      path: '/worlds',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal worlds — level empty',
      description: 'Fourteen World Partition layers, eight Epic documentation tiles, five stream methods, four cell tracks. Level empty. Occupancy of the partition, not a loaded UWorld.',
    },
    {
      path: '/levels',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU levels — same reading as /worlds',
      description: 'Same Unreal worlds reading as /worlds. Fourteen partition layers, eight Epic World Partition tiles. Level empty. Hardware QPU lane stays empty.',
    },
    {
      path: '/music',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal music — score empty',
      description: 'Fourteen audio graphs, eight Epic MetaSounds and mixer tiles, five mix methods, four mixer tracks. Score empty. Occupancy of the score, not a playing mix.',
    },
    {
      path: '/audio',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU audio — same reading as /music',
      description: 'Same Unreal music reading as /music. Fourteen audio graphs, eight Epic documentation tiles. Score empty. Hardware QPU lane stays empty.',
    },
    {
      path: '/art',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal art — canvas empty',
      description: 'Fourteen lookdev surfaces, eight Epic materials and lighting tiles, five look methods, four mesh tracks. Canvas empty. Occupancy of the look, not a rendered frame.',
    },
    {
      path: '/look',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU look — same reading as /art',
      description: 'Same Unreal art reading as /art. Fourteen lookdev surfaces, eight Epic documentation tiles. Canvas empty. Hardware QPU lane stays empty.',
    },
    {
      path: '/literature',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal literature — page empty',
      description: 'Fourteen narrative folios, eight Epic localization and sequencer tiles, five cite methods, four text tracks. Page empty. Occupancy of the page, not a written book.',
    },
    {
      path: '/narrative',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU narrative — same reading as /literature',
      description: 'Same Unreal literature reading as /literature. Fourteen folios, eight Epic documentation tiles. Page empty. Poems stay at /poems.',
    },
    {
      path: '/math',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal math — scalar empty',
      description: 'Fourteen FMath types, eight Epic vector and Kismet tiles, five vector methods, four scalar tracks. Scalar empty. Occupancy of the library, not a computed result.',
    },
    {
      path: '/vectors',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU vectors — same reading as /math',
      description: 'Same Unreal math reading as /math. Fourteen FMath types, eight Epic documentation tiles. Scalar empty. Millennium and theorems keep their own doors.',
    },
    {
      path: '/speech',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal speech — voice empty',
      description: 'Fourteen voice phones, eight Epic MetaHuman viseme tiles, five speak methods, four wave tracks. Voice empty. Occupancy of the voice, not a spoken line.',
    },
    {
      path: '/voice',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU voice — same reading as /speech',
      description: 'Same Unreal speech reading as /speech. Fourteen phones, eight Epic documentation tiles. Voice empty. Music stays at /music.',
    },
    {
      path: '/translator',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal translator — culture empty',
      description: 'Fourteen localization cultures, eight Epic dashboard and PO tiles, five gather methods, four key tracks. Culture empty. Occupancy of the dashboard, not a translated string.',
    },
    {
      path: '/locale',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU locale — same reading as /translator',
      description: 'Same Unreal translator reading as /translator. Fourteen cultures, eight Epic documentation tiles. Culture empty. Literature stays at /literature.',
    },
    {
      path: '/human',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal human — figure empty',
      description: 'Fourteen MetaHuman parts, eight Epic body and groom tiles, five rig methods, four groom tracks. Figure empty. Occupancy of MetaHuman, not a spawned pawn.',
    },
    {
      path: '/metahuman',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU metahuman — same reading as /human',
      description: 'Same Unreal human reading as /human. Fourteen MetaHuman parts, eight Epic documentation tiles. Figure empty. /face/N stays the vector-equilibrium faces.',
    },
    {
      path: '/involution',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal involution — pair empty',
      description: 'Fourteen plugin face pairs, eight involution.uuidna.com tiles, five pair methods, four role tracks. Pair empty on involution.uuidna.com. Fuse 0. Occupancy of the involution, not a fused device.',
    },
    {
      path: '/pair',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU pair — same reading as /involution',
      description: 'Same Unreal involution reading as /involution. Fourteen face pairs, eight involution.uuidna.com tiles. Pair empty. Experience stays at /experience. Involute stays at /involute.',
    },
    {
      path: '/design',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal design — layout empty',
      description: 'Fourteen UMG and Slate widgets, eight Epic UI documentation tiles, five layout methods, four theme tracks. Layout empty. Occupancy of the layout, not a painted widget.',
    },
    {
      path: '/ui',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU ui — same reading as /design',
      description: 'Same Unreal design reading as /design. Fourteen widgets, eight Epic documentation tiles. Layout empty. Art stays at /art.',
    },
    {
      path: '/quality',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal quality — preset empty',
      description: 'Fourteen scalability grades, eight Epic device-profile tiles, five grade methods, four cinematic tracks. Preset empty. Occupancy of the preset, not a live quality cvar.',
    },
    {
      path: '/presets',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU presets — same reading as /quality',
      description: 'Same Unreal quality reading as /quality. Fourteen grades, eight Epic documentation tiles. Preset empty. /scale stays serverless.',
    },
    {
      path: '/battle',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal battle — arena empty',
      description: 'Fourteen GAS combat arenas, eight Epic Lyra and ability tiles, five fight methods, four team tracks. Arena empty. Occupancy of GAS, not a live match.',
    },
    {
      path: '/combat',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU combat — same reading as /battle',
      description: 'Same Unreal battle reading as /battle. Fourteen arenas, eight Epic documentation tiles. Arena empty. Tournament stays at /tournament.',
    },
    {
      path: '/strategies',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal strategies — planner empty',
      description: 'Fourteen behavior-tree plans, eight Epic EQS and StateTree tiles, five plan methods, four crowd tracks. Planner empty. Occupancy of the tree, not a running controller.',
    },
    {
      path: '/tactics',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU tactics — same reading as /strategies',
      description: 'Same Unreal strategies reading as /strategies. Fourteen plans, eight Epic documentation tiles. Planner empty. Battle stays at /battle.',
    },
    {
      path: '/docs',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal docs — shelf empty',
      description: 'Fourteen documentation shelves, eight Epic catalog tiles, five cite methods, four note tracks. Shelf empty. Occupancy of the catalog, not a written page.',
    },
    {
      path: '/guides',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU guides — same reading as /docs',
      description: 'Same Unreal docs reading as /docs. Fourteen shelves, eight Epic documentation tiles. Shelf empty. Paper stays at /paper. Manual stays at /manual.',
    },
    {
      path: '/insights',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal audit — trace empty',
      description: 'Fourteen Insights probes, eight Epic trace and stat tiles, five probe methods, four log tracks. Trace empty. Occupancy of Insights, not a live capture.',
    },
    {
      path: '/trace',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU trace — same reading as /insights',
      description: 'Same Unreal audit reading as /insights. Fourteen probes, eight Epic documentation tiles. Trace empty. MCP qpu_audit stays the SEO census.',
    },
    {
      path: '/message',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal message — inbox empty',
      description: 'Fourteen Message Bus envelopes, eight Epic messaging tiles, five route methods, four queue tracks. Inbox empty. Occupancy of the bus, not a live packet.',
    },
    {
      path: '/bus',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU bus — same reading as /message',
      description: 'Same Unreal message reading as /message. Fourteen envelopes, eight Epic documentation tiles. Inbox empty. Events stay at /events. MCP stays JSON-RPC.',
    },
    {
      path: '/graph',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal graph — pin empty',
      description: 'Fourteen Blueprint, Material, Niagara, and Anim nodes, eight Epic graph tiles, five wire methods, four graph tracks. Pin empty. Occupancy of the sheet, not a compiled Blueprint.',
    },
    {
      path: '/nodes',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU nodes — same reading as /graph',
      description: 'Same Unreal graph reading as /graph. Fourteen nodes, eight Epic documentation tiles. Pin empty. Music stays at /music. Strategies stay at /strategies.',
    },
    {
      path: '/card',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal card — deck empty',
      description: 'Fourteen Paper2D and CommonUI ranks, eight Epic card tiles, five deal methods, four tile tracks. Deck empty. Occupancy of the deck, not a dealt hand.',
    },
    {
      path: '/deck',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU deck — same reading as /card',
      description: 'Same Unreal card reading as /card. Fourteen ranks, eight Epic documentation tiles. Deck empty. Open Graph stays at /og. Design stays at /design.',
    },
    {
      path: '/animation',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal animation — clip empty',
      description: 'Fourteen sequence, montage, and Control Rig clips, eight Epic animation tiles, five pose methods, four notify tracks. Clip empty. Occupancy of the sequence, not a playing pose.',
    },
    {
      path: '/anim',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU anim — same reading as /animation',
      description: 'Same Unreal animation reading as /animation. Fourteen clips, eight Epic documentation tiles. Clip empty. Graph stays at /graph. Human stays at /human.',
    },
    {
      path: '/locales',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal locales — catalog empty',
      description: 'Fourteen ICU locale tags, eight Unicode CLDR tiles, five list methods, four collation tracks. Catalog empty. Occupancy of the catalog, not a translated string.',
    },
    {
      path: '/i18n',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU i18n — same reading as /locales',
      description: 'Same Unreal locales reading as /locales. Fourteen tags, eight Unicode CLDR tiles. Catalog empty. Translator stays at /translator. GET /locale stays that dashboard.',
    },
    {
      path: '/library',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal library — vault empty',
      description: 'Fourteen Fab, Quixel, and vault packs, eight Epic content tiles, five browse methods. Vault empty. Occupancy of the vault, not a downloaded asset.',
    },
    {
      path: '/fab',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU fab — same reading as /library',
      description: 'Same Unreal library reading as /library. Fourteen packs, eight Epic documentation tiles. Vault empty. Apps stay at /apps. Art stays at /art.',
    },
    {
      path: '/collections',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal collections — set empty',
      description: 'Fourteen Content Browser collection kinds, eight Epic organization tiles, five gather methods. Set empty. Occupancy of the set, not a gathered asset.',
    },
    {
      path: '/sets',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU sets — same reading as /collections',
      description: 'Same Unreal collections reading as /collections. Fourteen kinds, eight Epic documentation tiles. Set empty. Library stays at /library. Card stays at /card.',
    },
    {
      path: '/roles',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal roles — role empty',
      description: 'Fourteen ENetRole and replication faces, eight Epic networking tiles, five replicate methods. Role empty. Occupancy of the role, not a possessed pawn.',
    },
    {
      path: '/netrole',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU netrole — same reading as /roles',
      description: 'Same Unreal roles reading as /roles. Fourteen faces, eight Epic documentation tiles. Role empty. Player stays at /player. Battle stays at /battle.',
    },
    {
      path: '/icons',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal icons — icon empty',
      description: 'Fourteen Slate style-set marks, eight Epic editor-icon tiles, five cite methods. Icon empty. Occupancy of the style set, not a painted glyph.',
    },
    {
      path: '/glyphs',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU glyphs — same reading as /icons',
      description: 'Same Unreal icons reading as /icons. Fourteen marks, eight Epic documentation tiles. Icon empty. Art stays at /art. Fonts stay at /fonts.',
    },
    {
      path: '/symbols',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal symbols — stack empty',
      description: 'Fourteen debug-symbol names, eight Epic callstack tiles, five resolve methods. Stack empty. Occupancy of the name, not a resolved frame.',
    },
    {
      path: '/sigils',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU sigils — same reading as /symbols',
      description: 'Same Unreal symbols reading as /symbols. Fourteen names, eight Epic documentation tiles. Stack empty. Icons stay at /icons. Insights stay at /insights.',
    },
    {
      path: '/games',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal games — title empty',
      description: 'Fourteen game titles, eight Epic Lyra and session tiles, five shelf methods. Title empty. Occupancy of the shelf, not a running match.',
    },
    {
      path: '/titles',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU titles — same reading as /games',
      description: 'Same Unreal games reading as /games. Fourteen titles, eight Epic documentation tiles. Title empty. Apps stay at /apps. Theorems stay at /theorems.',
    },
    {
      path: '/heart',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal heart — pulse empty',
      description: 'Fourteen heart chambers, eight Epic ticker and timer tiles, five pulse methods. Pulse empty. Occupancy of the beat, not a live heartbeat.',
    },
    {
      path: '/pulse',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU pulse — same reading as /heart',
      description: 'Same Unreal heart reading as /heart. Fourteen chambers, eight Epic documentation tiles. Pulse empty. Perf stays at /perf. Human stays at /human.',
    },
    {
      path: '/fonts',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal fonts — type empty',
      description: 'Fourteen Slate and UMG typefaces, eight Epic font-asset tiles, five shape methods. Type empty. Occupancy of the typeface, not a drawn glyph.',
    },
    {
      path: '/typeface',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU typeface — same reading as /fonts',
      description: 'Same Unreal fonts reading as /fonts. Fourteen typefaces, eight Epic documentation tiles. Type empty. /face/N stays vector-equilibrium faces.',
    },
    {
      path: '/squad',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal tournament player roles — position empty',
      description: 'Fourteen lineup positions, eight Epic tournament tiles, five assign methods. Position empty. Occupancy of the lineup, not a possessed pawn.',
    },
    {
      path: '/lineup',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU lineup — same reading as /squad',
      description: 'Same Unreal tournament player roles as /squad. Fourteen positions, eight Epic documentation tiles. Position empty. Design stays at /design.',
    },
    {
      path: '/cdn',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal CDN — origin empty',
      description: 'Fourteen CDN edges, eight cdn.uuidna.com tiles, five push methods. Origin empty. Named host, one licence, no wildcard. Occupancy of the origin, not a cached byte.',
    },
    {
      path: '/cache',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU cache — same reading as /cdn',
      description: 'Same Unreal CDN reading as /cdn. Fourteen edges, eight cdn.uuidna.com tiles. Origin empty. Scale stays at /scale. Icons stay at /icons.',
    },
    {
      path: '/auth',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal auth — session empty',
      description: 'Fourteen session claims, eight auth.uuidna.com tiles, five challenge methods. Session empty. Named host, one licence, no wildcard. Occupancy of the session, not a logged-in user.',
    },
    {
      path: '/session',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU session — same reading as /auth',
      description: 'Same Unreal auth reading as /auth. Fourteen claims, eight auth.uuidna.com tiles. Session empty. Seat stays at /seat. Author stays at /author.',
    },
    {
      path: '/chat',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal chat — room empty',
      description: 'Fourteen chat rooms, eight chat.uuidna.com tiles, five join methods. Room empty. Named host, one licence, no wildcard. Occupancy of the room, not a spoken line.',
    },
    {
      path: '/room',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU room — same reading as /chat',
      description: 'Same Unreal chat reading as /chat. Fourteen rooms, eight chat.uuidna.com tiles. Room empty. Message stays at /message. MCP stays JSON-RPC.',
    },
    {
      path: '/mail',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal mail — mailbox empty',
      description: 'Fourteen mailboxes, eight mail.uuidna.com tiles, five enqueue methods. Mailbox empty. Named host, one licence, no wildcard. Occupancy of the mailbox, not a delivered letter.',
    },
    {
      path: '/post',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU post — same reading as /mail',
      description: 'Same Unreal mail reading as /mail. Fourteen boxes, eight mail.uuidna.com tiles. Mailbox empty. Message stays at /message. Manual stays at /manual.',
    },
    {
      path: '/imagine',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal imagine — frame empty',
      description: 'Fourteen imagine frames, eight imagine.uuidna.com tiles, five prompt methods. Frame empty. Named host, one licence, no wildcard. Occupancy of the frame, not a generated still.',
    },
    {
      path: '/vision',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU vision — same reading as /imagine',
      description: 'Same Unreal imagine reading as /imagine. Fourteen frames, eight imagine.uuidna.com tiles. Frame empty. Art stays at /art. Open Graph stays at /og.',
    },
    {
      path: '/perf',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal speed — tick empty',
      description: 'Fourteen tick and stat-unit faces, eight Epic performance tiles, five budget methods. Tick empty. Occupancy of the tick, not a measured frame time.',
    },
    {
      path: '/fps',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU fps — same reading as /perf',
      description: 'Same Unreal speed reading as /perf. Fourteen ticks, eight Epic documentation tiles. Tick empty. GET /speed stays constructor occupancy vs 2^n.',
    },
    {
      path: '/audit',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal named audit — ledger empty',
      description: 'Fourteen ledger faces, eight audit.uuidna.com tiles, five attest methods. Ledger empty. Named host, one licence, no wildcard. Occupancy of the ledger, not a written finding.',
    },
    {
      path: '/ledger',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU ledger — same reading as /audit',
      description: 'Same Unreal named audit reading as /audit. Fourteen faces, eight audit.uuidna.com tiles. Ledger empty. Insights stays at /insights. MCP qpu_audit stays SEO.',
    },
    {
      path: '/uuidna',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal uuidna — apex empty',
      description: 'Fourteen kernel faces, eight uuidna.com tiles, five cite methods. Apex empty. Occupancy of the apex, not a minted theorem. This package does not mint keys.',
    },
    {
      path: '/kernel',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU kernel — same reading as /uuidna',
      description: 'Same Unreal uuidna reading as /uuidna. Fourteen faces, eight uuidna.com tiles. Apex empty. Theorems stay at /theorems. Axioms stay at /axioms.',
    },
    {
      path: '/next',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal next — canary empty',
      description: 'Fourteen next lanes, eight next.uuidna.com tiles, five preview methods. Canary empty. Named host, one licence, no wildcard. Occupancy of the canary, not a shipped release.',
    },
    {
      path: '/canary',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU canary — same reading as /next',
      description: 'Same Unreal next reading as /next. Fourteen lanes, eight next.uuidna.com tiles. Canary empty. Realize stays at /realize. Releases stay at /releases.',
    },
    {
      path: '/radio',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal radio — tuner empty',
      description: 'Fourteen radio bands, eight radio.uuidna.com tiles, five tune methods. Tuner empty. Named host, one licence, no wildcard. Occupancy of the tuner, not a live broadcast.',
    },
    {
      path: '/broadcast',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU broadcast — same reading as /radio',
      description: 'Same Unreal radio reading as /radio. Fourteen bands, eight radio.uuidna.com tiles. Tuner empty. Music stays at /music. Speech stays at /speech.',
    },
    {
      path: '/calc',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal calc — pad empty',
      description: 'Fourteen calc pads, eight calc.uuidna.com tiles, five add methods. Pad empty. Named host, one licence, no wildcard. Occupancy of the pad, not a computed result.',
    },
    {
      path: '/compute',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU compute — same reading as /calc',
      description: 'Same Unreal calc reading as /calc. Fourteen pads, eight calc.uuidna.com tiles. Pad empty. Math stays at /math. Metrics stay at /metrics. Releases stay at /releases.',
    },
    {
      path: '/science',
      kind: 'reading',
      jsonAlternate: true,
      title: 'Unreal science — domains empty',
      description: 'Fourteen science domains on plugin faces, eight Epic industry tiles, five lab methods. Occupancy of the domains, not a running experiment. Labs stay cited, never dispatched.',
    },
    {
      path: '/domains',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU domains — same reading as /science',
      description: 'Same Unreal science reading as /science. Fourteen domains, eight Epic industry tiles. Occupancy of the catalogue, not a live lab. Engine stays at /unreal.',
    },
    {
      path: '/live',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU live — occupancy now',
      description: 'Live metrics movie walks k mod 14. Formula versus peer and every speed rung occupy the same fourteen VE faces.',
    },
    {
      path: '/og',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU hero — Open Graph card',
      description: 'The homepage hero is the Open Graph image: a 1200×630 SVG of the BindingPoint pentagram, the empty seat, and the 14×14 hologram.',
    },
    {
      path: '/bindings',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU bindings — fused environment',
      description: 'src/bindings folders per provider. Every cloud, hardware point, and ISA has a driver. QPU auto-recognizes the live env. The chip named QPU stays empty.',
    },
    {
      path: '/environment',
      kind: 'reading',
      jsonAlternate: true,
      title: 'QPU environment — always fused',
      description: 'Auto-recognized Worker env, host arch, and hardware points fused into one reading. The QPU chip seat admits nothing.',
    },
    {
      path: '/paper',
      kind: 'paper',
      jsonAlternate: false,
      title: 'The QPU worker — research-software paper',
      description: `Research-software paper: proof of concept and proof of work for @uuidna/unreal. Constructors here; Lean proofs on uuidna. ${h.veFaces} faces × ${h.veFaces} reflections.`,
    },
    {
      path: '/manual',
      kind: 'manual',
      jsonAlternate: false,
      title: 'QPU user manual',
      description: 'Operate the QPU worker: JSON doors, VitePress hologram, install, deploy, errors, citation, licence.',
    },
    {
      path: '/author',
      kind: 'author',
      jsonAlternate: false,
      title: `${AUTHOR} — QPU`,
      description: `Author of @uuidna/unreal. ORCID ${ORCID}. Captain coins ${DONATE_URL}. Algebra, proof, and claim stay with the uuidna kernel.`,
    },
  ]
  for (const f of qpuFacesOf()) {
    routes.push({
      path: `/face/${f.face}`,
      kind: 'face',
      jsonAlternate: false,
      title: `QPU face ${f.face}↔${f.opposite}`,
      description: `Vector-equilibrium face ${f.face} pairs through the void with ${f.opposite}. ${VE_FACES} reflections of this superposition.`,
    })
  }
  return routes
}

const jsonLdOf = (r: SeoRoute, canonical: string): Record<string, unknown> => {
  const h = qpuHologramOf()
  const base = {
    '@context': 'https://schema.org',
    url: canonical,
    inLanguage: 'en',
    license: LICENSE,
    author: person(),
    publisher: person(),
    funder: person(),
    isPartOf: { '@type': 'WebSite', name: 'QPU', url: `${ORIGIN}/` },
    isBasedOn: UUIDNA_DOI_URL,
    identifier: [`https://doi.org/${UUIDNA_DOI}`, DONATE_URL],
    potentialAction: donateAction(canonical),
    image: ogImageLd(),
  }
  if (r.kind === 'home') {
    return {
      ...base,
      '@type': 'WebSite',
      name: r.title,
      description: r.description,
      mainEntity: {
        '@type': 'SoftwareApplication',
        name: '@uuidna/unreal',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Cloudflare Workers',
        url: `${ORIGIN}/`,
        codeRepository: 'https://github.com/uuidna/unreal',
        license: LICENSE,
        funding: { '@type': 'Grant', url: DONATE_URL, identifier: DONATE_URL },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
    }
  }
  if (r.kind === 'paper') {
    return {
      ...base,
      '@type': 'ScholarlyArticle',
      headline: r.title,
      abstract: r.description,
      keywords: KEYWORDS.join(', '),
    }
  }
  if (r.kind === 'manual') {
    return { ...base, '@type': 'TechArticle', headline: r.title, abstract: r.description }
  }
  if (r.kind === 'author') {
    return { ...base, '@type': 'ProfilePage', mainEntity: person() }
  }
  if (r.kind === 'face') {
    return {
      ...base,
      '@type': 'WebPage',
      name: r.title,
      description: r.description,
      about: { '@type': 'Thing', name: `VE face ${r.path.slice('/face/'.length)} of ${h.veFaces}` },
    }
  }
  return {
    ...base,
    '@type': 'WebPage',
    name: r.title,
    description: r.description,
    potentialAction: r.jsonAlternate
      ? [
          donateAction(canonical),
          {
            '@type': 'ViewAction',
            target: [
              { '@type': 'EntryPoint', urlTemplate: canonical, contentType: 'text/html' },
              { '@type': 'EntryPoint', urlTemplate: canonical, contentType: 'application/json' },
            ],
          },
        ]
      : donateAction(canonical),
  }
}

export type SeoDoc = { title?: string; description?: string }

const titled = (fallback: string, doc?: SeoDoc): string => doc?.title?.trim() || fallback
const described = (fallback: string, doc?: SeoDoc): string => doc?.description?.trim() || fallback

export const qpuSeoOf = (path: string, doc?: SeoDoc): QpuSeo => {
  const route = routeOf(path)
  if (route === '/404' || route.endsWith('/404')) {
    const canonical = `${ORIGIN}/404`
    const title = titled('No such reading', doc)
    const description = described('This path is not a QPU door.', doc)
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      url: canonical,
      funder: person(),
      potentialAction: donateAction(canonical),
      image: ogImageLd(),
    }
    return {
      route: '/404',
      canonical,
      title,
      description,
      keywords: [...KEYWORDS],
      kind: 'gone',
      jsonLd,
      head: [
        ['link', { rel: 'canonical', href: canonical }],
        ['meta', { name: 'robots', content: 'noindex, nofollow' }],
        ['meta', { name: 'description', content: description }],
        ...revolutHead(canonical),
        ['meta', { property: 'og:type', content: 'website' }],
        ['meta', { property: 'og:site_name', content: 'QPU' }],
        ['meta', { property: 'og:title', content: title }],
        ['meta', { property: 'og:description', content: description }],
        ['meta', { property: 'og:url', content: canonical }],
        ...ogHead(),
        ['script', { type: 'application/ld+json' }, JSON.stringify(jsonLd)],
      ],
    }
  }
  const r = qpuRoutesOf().find((x) => x.path === route)
  if (!r) {
    return qpuSeoOf('/404')
  }
  const reading: SeoRoute = {
    ...r,
    title: titled(r.title, doc),
    description: described(r.description, doc),
  }
  const canonical = reading.path === '/' ? `${ORIGIN}/` : `${ORIGIN}${reading.path}`
  const ld = jsonLdOf(reading, canonical)
  const ogType = reading.kind === 'home' ? 'website' : reading.kind === 'paper' ? 'article' : 'website'
  const head: HeadTuple[] = [
    ['link', { rel: 'canonical', href: canonical }],
    ['link', { rel: 'alternate', href: canonical, hreflang: 'en' }],
    ['link', { rel: 'alternate', href: canonical, hreflang: 'x-default' }],
    ['link', { rel: 'license', href: LICENSE }],
    ...revolutHead(canonical),
    ['meta', { name: 'description', content: reading.description }],
    ['meta', { name: 'keywords', content: KEYWORDS.join(', ') }],
    ['meta', { name: 'author', content: AUTHOR }],
    ['meta', { name: 'robots', content: 'index, follow' }],
    ['meta', { property: 'og:type', content: ogType }],
    ['meta', { property: 'og:site_name', content: 'QPU' }],
    ['meta', { property: 'og:locale', content: 'en_US' }],
    ['meta', { property: 'og:title', content: reading.title }],
    ['meta', { property: 'og:description', content: reading.description }],
    ['meta', { property: 'og:url', content: canonical }],
    ...ogHead(),
    ['meta', { name: 'twitter:title', content: reading.title }],
    ['meta', { name: 'twitter:description', content: reading.description }],
    ['script', { type: 'application/ld+json' }, JSON.stringify(ld)],
  ]
  if (reading.jsonAlternate) {
    head.splice(3, 0, ['link', { rel: 'alternate', type: 'application/json', href: canonical }])
  }
  if (reading.kind === 'paper') {
    head.push(
      ['meta', { name: 'citation_title', content: reading.title }],
      ['meta', { name: 'citation_author', content: AUTHOR }],
      ['meta', { name: 'citation_publication_date', content: '2026-09-07' }],
      ['meta', { name: 'citation_doi', content: UUIDNA_DOI }],
      ['meta', { name: 'citation_funding_url', content: DONATE_URL }],
    )
  }
  return {
    route: reading.path,
    canonical,
    title: reading.title,
    description: reading.description,
    keywords: [...KEYWORDS],
    kind: reading.kind,
    jsonLd: ld,
    head,
  }
}

export const SEO_OG_REQUIRED = [
  'og:title', 'og:description', 'og:url', 'og:type', 'og:image', 'og:site_name',
  'og:image:width', 'og:image:height', 'og:image:type', 'og:image:alt',
] as const

export const qpuSeoGaps = (seo: QpuSeo): string[] => {
  const missing: string[] = []
  if (!seo.head.some((h) => h[0] === 'link' && h[1].rel === 'canonical')) missing.push('link[rel=canonical]')
  for (const p of SEO_OG_REQUIRED) {
    if (!seo.head.some((h) => h[0] === 'meta' && h[1].property === p)) missing.push(`meta[property=${p}]`)
  }
  for (const h of seo.head) {
    if (h[0] === 'meta' && (h[1].name ?? '').startsWith('og:')) missing.push(`og uses name= (${h[1].name})`)
  }
  if (!seo.head.some((h) => h[0] === 'script' && h[1].type === 'application/ld+json')) missing.push('JSON-LD')
  if (typeof seo.jsonLd['@type'] !== 'string') missing.push('jsonLd.@type')
  if (typeof (seo.jsonLd.image as { url?: string } | undefined)?.url !== 'string') missing.push('jsonLd.image')
  if (!seo.canonical.startsWith(ORIGIN)) missing.push('canonical host')
  if (!seo.title.trim()) missing.push('title')
  if (!seo.description.trim()) missing.push('description')
  if (!seo.head.some((h) => h[0] === 'link' && h[1].rel === 'payment' && (h[1].href ?? '').includes('revolut.me')))
    missing.push('link[rel=payment] revolut')
  if (!seo.head.some((h) => h[0] === 'meta' && h[1].name === 'funding' && (h[1].content ?? '').includes('revolut.me')))
    missing.push('meta[name=funding] revolut')
  if (!JSON.stringify(seo.jsonLd).includes('revolut.me')) missing.push('JSON-LD revolut')
  if (seo.kind !== 'gone' && seo.description.length < 40) missing.push('description short')
  return missing
}

export const qpuSitemapOf = (): { loc: string; path: string }[] =>
  qpuRoutesOf().map((r) => ({
    path: r.path,
    loc: r.path === '/' ? `${ORIGIN}/` : `${ORIGIN}${r.path}`,
  }))

export const qpuSitemapXmlOf = (): string => {
  const urls = qpuSitemapOf()
    .map((u) => `  <url>\n    <loc>${xmlEscape(u.loc)}</loc>\n  </url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

export const qpuRobotsTxtOf = (): string =>
  `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`

export const qpuSeoAuditOf = (): { ok: boolean; pages: number; gaps: { path: string; missing: string[] }[] } => {
  const titles = new Set<string>()
  const descriptions = new Set<string>()
  const gaps: { path: string; missing: string[] }[] = []
  for (const r of qpuRoutesOf()) {
    const seo = qpuSeoOf(r.path)
    const missing = qpuSeoGaps(seo)
    if (titles.has(seo.title)) missing.push('duplicate title')
    if (descriptions.has(seo.description)) missing.push('duplicate description')
    titles.add(seo.title)
    descriptions.add(seo.description)
    if (missing.length) gaps.push({ path: r.path, missing })
  }
  const gone = qpuSeoGaps(qpuSeoOf('/404'))
  if (gone.length) gaps.push({ path: '/404', missing: gone })
  const map = qpuSitemapOf()
  if (map.some((u) => u.path.includes('404'))) gaps.push({ path: '/sitemap.xml', missing: ['404 in sitemap'] })
  if (map.length !== qpuRoutesOf().length) gaps.push({ path: '/sitemap.xml', missing: ['count drift'] })
  if (!qpuRobotsTxtOf().includes(`${ORIGIN}/sitemap.xml`)) gaps.push({ path: '/robots.txt', missing: ['sitemap line'] })
  return { ok: gaps.length === 0, pages: qpuRoutesOf().length, gaps }
}
