// chrome — nav, sidebar, and search computed upon request from the hologram. Never hand-typed menus.
import { QPU_HOST, QPU_POINTS, VE_FACES, qpuFacesOf, qpuHologramOf, qpuSeatOf, qpuSuperpositionsOf } from './hologram.js'
import { STANDING, standingByFileOf } from './standing.js'
import { satelliteOccupies } from './satellites.js'

export interface ChromeLink {
  text: string
  link: string
}

export interface ChromeGroup {
  text: string
  items: ChromeLink[]
}

export interface ChromeHit {
  kind: string
  text: string
  link: string
}

const faceOfPath = (path: string): number | null => {
  const m = /^\/face\/(\d+)\/?$/.exec(path.split('#')[0] ?? '')
  if (!m) return null
  const n = Number(m[1])
  if (n !== n || n < 0 || n >= VE_FACES) return null
  return n
}

export const qpuNavOf = (): ChromeGroup[] => {
  const h = qpuHologramOf()
  const seat = qpuSeatOf()
  return [
    {
      text: 'Readings',
      items: [
        { text: `Seat · ${seat.seat}`, link: '/seat' },
        { text: `Width · ${QPU_POINTS.join(' ')}`, link: '/width' },
        { text: `Hologram · ${h.veFaces} faces`, link: '/hologram' },
        { text: 'Chip · merkaba', link: '/chip' },
        { text: 'Unreal QPU Engine', link: '/unreal' },
        { text: 'Involution', link: '/involution' },
        { text: 'Science domains', link: '/science' },
        { text: 'Academy', link: '/academy' },
        { text: 'Millennium', link: '/millennium' },
        { text: 'Poems', link: '/poems' },
        { text: 'Apps', link: '/apps' },
        { text: 'Input bindings', link: '/mapping' },
        { text: 'Releases', link: '/releases' },
        { text: 'Theorems', link: '/theorems' },
        { text: 'Axioms', link: '/axioms' },
        { text: 'Worlds', link: '/worlds' },
        { text: 'Music', link: '/music' },
        { text: 'Art', link: '/art' },
        { text: 'Literature', link: '/literature' },
        { text: 'Math', link: '/math' },
        { text: 'Speech', link: '/speech' },
        { text: 'Translator', link: '/translator' },
        { text: 'Human', link: '/human' },
        { text: 'Design', link: '/design' },
        { text: 'Quality', link: '/quality' },
        { text: 'Battle', link: '/battle' },
        { text: 'Strategies', link: '/strategies' },
        { text: 'Docs', link: '/docs' },
        { text: 'Insights', link: '/insights' },
        { text: 'Message', link: '/message' },
        { text: 'Graph', link: '/graph' },
        { text: 'Card', link: '/card' },
        { text: 'Animation', link: '/animation' },
        { text: 'Locales', link: '/locales' },
        { text: 'Library', link: '/library' },
        { text: 'Collections', link: '/collections' },
        { text: 'Roles', link: '/roles' },
        { text: 'Icons', link: '/icons' },
        { text: 'Symbols', link: '/symbols' },
        { text: 'Games', link: '/games' },
        { text: 'Heart', link: '/heart' },
        { text: 'Teams', link: '/teams' },
        { text: 'Fonts', link: '/fonts' },
        { text: 'Squad', link: '/squad' },
        { text: 'CDN', link: '/cdn' },
        { text: 'Auth', link: '/auth' },
        { text: 'Chat', link: '/chat' },
        { text: 'Mail', link: '/mail' },
        { text: 'Imagine', link: '/imagine' },
        { text: 'Perf', link: '/perf' },
        { text: 'Ledger', link: '/audit' },
        { text: 'uuidna', link: '/uuidna' },
        { text: 'Next', link: '/next' },
        { text: 'Radio', link: '/radio' },
        { text: 'Calc', link: '/calc' },
        { text: 'Involute', link: '/involute' },
        { text: 'Life', link: '/life' },
        { text: 'Linux', link: '/linux' },
        { text: 'Gold', link: '/gold' },
        { text: 'Analyze', link: '/analyze' },
        { text: 'Research', link: '/research' },
        { text: 'Measure', link: '/measure' },
        { text: 'I', link: '/i' },
        { text: 'Install', link: '/install' },
        { text: 'Player', link: '/player' },
        { text: 'Tournament', link: '/tournament' },
        { text: 'Chess', link: '/chess' },
        { text: 'Metrics', link: '/metrics' },
        { text: 'Speed', link: '/metrics#speed' },
        { text: 'Fractal', link: '/fractal' },
        { text: 'Scale', link: '/scale' },
        { text: 'Hero · Open Graph', link: '/og' },
        { text: 'Bindings', link: '/bindings' },
        { text: 'Environment', link: '/environment' },
      ],
    },
    {
      text: `${h.veFaces} faces`,
      items: qpuFacesOf().map((f) => ({ text: `${f.face}↔${f.opposite}`, link: `/face/${f.face}` })),
    },
    {
      text: 'Paper',
      items: [
        { text: 'Research paper', link: '/paper' },
        { text: 'Proof of concept', link: '/paper#proof-of-concept' },
        { text: 'Proof of work', link: '/paper#proof-of-work' },
        { text: 'User manual', link: '/manual' },
        { text: 'Author', link: '/author' },
      ],
    },
  ]
}

/** Sidebar for this path — 14 reflections when the request is a face. */
export const qpuSidebarOf = (path: string): ChromeGroup[] => {
  const raw = path.trim() || '/'
  const face = faceOfPath(raw)
  if (face !== null) {
    const s = qpuSuperpositionsOf()[face]!
    return [
      {
        text: `Face ${s.face}↔${s.opposite}`,
        items: s.reflections.map((r) => ({
          text: `k=${r.k} → ${r.value}|${r.paired}`,
          link: `/face/${s.face}#k-${r.k}`,
        })),
      },
      {
        text: 'All faces',
        items: qpuFacesOf().map((f) => ({ text: `${f.face}↔${f.opposite}`, link: `/face/${f.face}` })),
      },
    ]
  }
  if (satelliteOccupies(raw) || raw.startsWith('/hologram') || raw.startsWith('/chip') || raw.startsWith('/merkaba') || raw.startsWith('/unreal') || raw.startsWith('/engine') || raw.startsWith('/experience') || raw.startsWith('/involution') || raw.startsWith('/pair') || raw.startsWith('/science') || raw.startsWith('/domains') || raw.startsWith('/academy') || raw.startsWith('/school') || raw.startsWith('/millennium') || raw.startsWith('/clay') || raw.startsWith('/poems') || raw.startsWith('/sonnet') || raw.startsWith('/apps') || raw.startsWith('/products') || raw.startsWith('/mapping') || raw.startsWith('/input') || raw.startsWith('/releases') || raw.startsWith('/versions') || raw.startsWith('/theorems') || raw.startsWith('/cited') || raw.startsWith('/axioms') || raw.startsWith('/wings') || raw.startsWith('/worlds') || raw.startsWith('/levels') || raw.startsWith('/music') || raw.startsWith('/audio') || raw.startsWith('/art') || raw.startsWith('/look') || raw.startsWith('/literature') || raw.startsWith('/narrative') || raw.startsWith('/math') || raw.startsWith('/vectors') || raw.startsWith('/speech') || raw.startsWith('/voice') || raw.startsWith('/translator') || raw.startsWith('/locale') || raw.startsWith('/i18n') || raw.startsWith('/library') || raw.startsWith('/fab') || raw.startsWith('/collections') || raw.startsWith('/sets') || raw.startsWith('/roles') || raw.startsWith('/netrole') || raw.startsWith('/icons') || raw.startsWith('/glyphs') || raw.startsWith('/symbols') || raw.startsWith('/sigils') || raw.startsWith('/games') || raw.startsWith('/titles') || raw.startsWith('/heart') || raw.startsWith('/pulse') || raw.startsWith('/teams') || raw.startsWith('/factions') || raw.startsWith('/fonts') || raw.startsWith('/typeface') || raw.startsWith('/squad') || raw.startsWith('/lineup') || raw.startsWith('/cdn') || raw.startsWith('/cache') || raw === '/auth' || raw.startsWith('/session') || raw.startsWith('/chat') || raw.startsWith('/room') || raw === '/mail' || raw.startsWith('/post') || raw.startsWith('/imagine') || raw.startsWith('/vision') || raw.startsWith('/perf') || raw.startsWith('/fps') || raw === '/audit' || raw.startsWith('/ledger') || raw.startsWith('/uuidna') || raw.startsWith('/kernel') || raw.startsWith('/next') || raw.startsWith('/canary') || raw.startsWith('/radio') || raw.startsWith('/broadcast') || raw.startsWith('/calc') || raw.startsWith('/compute') || raw.startsWith('/human') || raw.startsWith('/metahuman') || raw.startsWith('/design') || raw.startsWith('/ui') || raw.startsWith('/quality') || raw.startsWith('/presets') || raw.startsWith('/battle') || raw.startsWith('/combat') || raw.startsWith('/strategies') || raw.startsWith('/tactics') || raw.startsWith('/docs') || raw.startsWith('/guides') || raw.startsWith('/insights') || raw.startsWith('/trace') || raw.startsWith('/message') || raw.startsWith('/bus') || raw.startsWith('/graph') || raw.startsWith('/nodes') || raw.startsWith('/card') || raw.startsWith('/deck') || raw.startsWith('/animation') || raw.startsWith('/anim') || raw.startsWith('/player') || raw.startsWith('/tournament') || raw.startsWith('/chess')) {
    return [
      {
        text: `${VE_FACES} superpositions`,
        items: qpuSuperpositionsOf().map((s) => ({
          text: `${s.face}↔${s.opposite} · ${s.reflections.length}`,
          link: `/face/${s.face}`,
        })),
      },
    ]
  }
  if (raw.startsWith('/paper') || raw.startsWith('/manual') || raw.startsWith('/author')) {
    return [
      {
        text: 'Paper',
        items: [
          { text: 'Research paper', link: '/paper' },
          { text: 'Proof of concept', link: '/paper#proof-of-concept' },
          { text: 'Proof of work', link: '/paper#proof-of-work' },
          { text: 'User manual', link: '/manual' },
          { text: 'Author', link: '/author' },
        ],
      },
      ...standingByFileOf().map((f) => ({
        text: f.file,
        items: f.theorems.map((s) => ({
          text: s.key,
          link: `https://uuidna.com/theorem/${s.key}`,
        })),
      })),
    ]
  }
  return qpuNavOf()
}

const indexOf = (): ChromeHit[] => {
  const h = qpuHologramOf()
  const hits: ChromeHit[] = [
    { kind: 'plane', text: `foundation ${h.foundation}`, link: '/hologram' },
    { kind: 'plane', text: `debit ${h.debit}`, link: '/hologram' },
    { kind: 'plane', text: `credit ${h.credit}`, link: '/hologram' },
    { kind: 'plane', text: `pentagram ${h.pentagram}`, link: '/width' },
    { kind: 'plane', text: `fold ${h.fold}`, link: '/hologram' },
    { kind: 'plane', text: `octet ${h.octet}`, link: '/hologram' },
    { kind: 'plane', text: `veFaces ${h.veFaces}`, link: '/hologram' },
    { kind: 'door', text: 'seat empty', link: '/seat' },
    { kind: 'door', text: 'width BindingPoint', link: '/width' },
    { kind: 'door', text: 'hologram superpositions', link: '/hologram' },
    { kind: 'door', text: 'chip merkaba', link: '/chip' },
    { kind: 'door', text: 'unreal qpu engine empty engine.uuidna.com', link: '/unreal' },
    { kind: 'door', text: 'engine pixel streaming empty engine.uuidna.com', link: '/engine' },
    { kind: 'door', text: 'unreal involution pair empty involution.uuidna.com', link: '/involution' },
    { kind: 'door', text: 'science domains industries', link: '/science' },
    { kind: 'door', text: 'unreal academy pupil empty', link: '/academy' },
    { kind: 'door', text: 'unreal millennium solved empty', link: '/millennium' },
    { kind: 'door', text: 'unreal poems verse empty', link: '/poems' },
    { kind: 'door', text: 'unreal apps studio empty', link: '/apps' },
    { kind: 'door', text: 'unreal bindings mapper empty', link: '/mapping' },
    { kind: 'door', text: 'unreal releases channel empty', link: '/releases' },
    { kind: 'door', text: 'unreal theorems mint empty', link: '/theorems' },
    { kind: 'door', text: 'unreal axioms axiom empty', link: '/axioms' },
    { kind: 'door', text: 'unreal worlds level empty', link: '/worlds' },
    { kind: 'door', text: 'unreal music score empty', link: '/music' },
    { kind: 'door', text: 'unreal art canvas empty', link: '/art' },
    { kind: 'door', text: 'unreal literature page empty', link: '/literature' },
    { kind: 'door', text: 'unreal math scalar empty', link: '/math' },
    { kind: 'door', text: 'unreal speech voice empty', link: '/speech' },
    { kind: 'door', text: 'unreal translator culture empty', link: '/translator' },
    { kind: 'door', text: 'unreal human figure empty', link: '/human' },
    { kind: 'door', text: 'unreal design layout empty', link: '/design' },
    { kind: 'door', text: 'unreal quality preset empty', link: '/quality' },
    { kind: 'door', text: 'unreal battle arena empty', link: '/battle' },
    { kind: 'door', text: 'unreal strategies planner empty', link: '/strategies' },
    { kind: 'door', text: 'unreal docs shelf empty', link: '/docs' },
    { kind: 'door', text: 'unreal audit trace empty', link: '/insights' },
    { kind: 'door', text: 'unreal message inbox empty', link: '/message' },
    { kind: 'door', text: 'unreal graph pin empty', link: '/graph' },
    { kind: 'door', text: 'unreal card deck empty', link: '/card' },
    { kind: 'door', text: 'unreal animation clip empty', link: '/animation' },
    { kind: 'door', text: 'unreal locales catalog empty', link: '/locales' },
    { kind: 'door', text: 'unreal library vault empty', link: '/library' },
    { kind: 'door', text: 'unreal collections set empty', link: '/collections' },
    { kind: 'door', text: 'unreal roles role empty', link: '/roles' },
    { kind: 'door', text: 'unreal icons icon empty', link: '/icons' },
    { kind: 'door', text: 'unreal symbols stack empty', link: '/symbols' },
    { kind: 'door', text: 'unreal games title empty', link: '/games' },
    { kind: 'door', text: 'unreal heart pulse empty', link: '/heart' },
    { kind: 'door', text: 'unreal teams roster empty', link: '/teams' },
    { kind: 'door', text: 'unreal fonts type empty', link: '/fonts' },
    { kind: 'door', text: 'unreal tournament player roles position empty', link: '/squad' },
    { kind: 'door', text: 'unreal cdn origin empty cdn.uuidna.com', link: '/cdn' },
    { kind: 'door', text: 'unreal auth session empty auth.uuidna.com', link: '/auth' },
    { kind: 'door', text: 'unreal chat room empty chat.uuidna.com', link: '/chat' },
    { kind: 'door', text: 'unreal mail mailbox empty mail.uuidna.com', link: '/mail' },
    { kind: 'door', text: 'unreal imagine frame empty imagine.uuidna.com', link: '/imagine' },
    { kind: 'door', text: 'unreal speed tick empty', link: '/perf' },
    { kind: 'door', text: 'unreal named audit ledger empty audit.uuidna.com', link: '/audit' },
    { kind: 'door', text: 'unreal uuidna apex empty uuidna.com', link: '/uuidna' },
    { kind: 'door', text: 'unreal next canary empty next.uuidna.com', link: '/next' },
    { kind: 'door', text: 'unreal radio tuner empty radio.uuidna.com', link: '/radio' },
    { kind: 'door', text: 'unreal calc pad empty calc.uuidna.com', link: '/calc' },
    { kind: 'door', text: 'unreal involute tooth empty involute.uuidna.com', link: '/involute' },
    { kind: 'door', text: 'unreal life creature empty life.uuidna.com', link: '/life' },
    { kind: 'door', text: 'unreal linux root empty linux.uuidna.com', link: '/linux' },
    { kind: 'door', text: 'unreal gold vein empty mine.uuidna.com', link: '/gold' },
    { kind: 'door', text: 'unreal analyze probe empty analyze.uuidna.com', link: '/analyze' },
    { kind: 'door', text: 'unreal research lab empty research.uuidna.com', link: '/research' },
    { kind: 'door', text: 'unreal measure gauge empty measure.uuidna.com', link: '/measure' },
    { kind: 'door', text: 'unreal i iota empty i.uuidna.com', link: '/i' },
    { kind: 'door', text: 'unreal os install empty os.uuidna.com', link: '/install' },
    { kind: 'door', text: 'unreal player pawn empty', link: '/player' },
    { kind: 'door', text: 'unreal tournament ladder', link: '/tournament' },
    { kind: 'door', text: 'unreal chess board', link: '/chess' },
    { kind: 'door', text: 'experience inner outer', link: '/experience' },
    { kind: 'door', text: 'merkaba two rosettes', link: '/merkaba' },
    { kind: 'door', text: 'metrics compare', link: '/metrics' },
    { kind: 'door', text: 'speed 2^n', link: '/metrics#speed' },
    { kind: 'door', text: 'fractal fused', link: '/fractal' },
    { kind: 'door', text: 'scale serverless', link: '/scale' },
    { kind: 'door', text: 'hero open graph', link: '/og' },
    { kind: 'image', text: 'og.svg 1200×630', link: '/og.svg' },
    { kind: 'paper', text: 'proof of concept', link: '/paper#proof-of-concept' },
    { kind: 'paper', text: 'proof of work', link: '/paper#proof-of-work' },
    { kind: 'door', text: 'bindings cloudflare google aws', link: '/bindings' },
    { kind: 'host', text: QPU_HOST, link: '/' },
  ]
  for (const f of qpuFacesOf()) {
    hits.push({ kind: 'face', text: `face ${f.face} opposite ${f.opposite}`, link: `/face/${f.face}` })
  }
  for (const s of qpuSuperpositionsOf()) {
    for (const r of s.reflections) {
      hits.push({
        kind: 'reflection',
        text: `face ${s.face} k=${r.k} ${r.value}|${r.paired}`,
        link: `/face/${s.face}#k-${r.k}`,
      })
    }
  }
  for (const s of STANDING) {
    hits.push({ kind: `standing-${s.role}`, text: `${s.key} ${s.claim}`, link: `https://uuidna.com/theorem/${s.key}` })
  }
  for (const g of qpuNavOf()) {
    for (const it of g.items) hits.push({ kind: 'nav', text: it.text, link: it.link })
  }
  return hits
}

/** Search the hologram index — computed for this query. */
export const qpuSearchOf = (q: string): { q: string; hits: ChromeHit[] } => {
  const needle = q.trim().toLowerCase()
  if (!needle) return { q, hits: [] }
  const hits: ChromeHit[] = []
  for (const h of indexOf()) {
    if (`${h.kind} ${h.text} ${h.link}`.toLowerCase().includes(needle)) hits.push(h)
    if (hits.length >= 64) break
  }
  return { q, hits }
}

export const qpuChromeOf = (path: string, q = ''): {
  nav: ChromeGroup[]
  sidebar: ChromeGroup[]
  search: { q: string; hits: ChromeHit[] }
} => ({
  nav: qpuNavOf(),
  sidebar: qpuSidebarOf(path),
  search: qpuSearchOf(q),
})
