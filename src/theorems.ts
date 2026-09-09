// theorems — occupancy of Lean theorems. JSON replica; HTML points at lean.uuidna.com.
// Occupancy leads fuse constructor uses onto named uuidna.com/theorem doors. Mint empty.
import './licence.js'
import { VE_FACES, qpuHexPageOf, qpuStarStrokeOf, qpuSuperpositionsOf, qpuTwoNOf } from './hologram.js'
import {
  CAPTAIN, LEAN_HOST, ORCID, THEOREM_HOST, UUIDNA_DOI,
  occupancyQuantumKeysOf, occupancyQuantumVisualOf, occupancyStandingLeadsOf,
} from './standing.js'
export {
  LEAN_THEOREM_FACES as UNREAL_THEOREM_FACES,
  LEAN_THEOREM_CENSUS as UNREAL_THEOREM_CENSUS,
  LEAN_THEOREM_METHODS as UNREAL_THEOREM_METHODS,
  LEAN_THEOREM_TRACKS as UNREAL_THEOREM_TRACKS,
} from '@uuidna/lean'
import { qpuLeanTheoremsHolds, qpuLeanTheoremsOf } from '@uuidna/lean'

const QUANTUM_FILE = 'Quantum.lean'
const LEAN_PUB = 'lean.uuidna.com'
const axiomHrefOf = (file: string): string => `${LEAN_HOST}/${file}`
const theoremHrefOf = (slug: string): string => new URL(slug, `${THEOREM_HOST}/`).href
const leanHrefOf = (path: string): string => {
  const u = new URL(path, `https://${LEAN_PUB}/`)
  if (u.protocol !== 'https:' || u.hostname !== LEAN_PUB) throw new Error('fuse: named domain only')
  return u.href
}
const quantumOf = () => ({
  ...occupancyQuantumVisualOf(),
  faces: VE_FACES,
  amplitudes: qpuTwoNOf(VE_FACES),
  particle: qpuTwoNOf(0),
  stroke: qpuStarStrokeOf(),
  merge: true as const,
  interact: true as const,
})

/** Complex occupancy lines. Each stroke leads to a Lean theorem discovery. */
const discoveryLinesOf = (leads: readonly { key: string; file: string; prior: string; axiom: { href: string }; quantum: boolean }[]) => {
  const stroke = qpuStarStrokeOf()
  const tiles = qpuSuperpositionsOf()
  return leads.map((row, i) => {
    const face = i % VE_FACES
    const tile = tiles[face]!
    return {
      face,
      door: tile.door,
      referer: tile.referer,
      bend: stroke[i % stroke.length]!,
      from: row.axiom.href,
      to: row.prior,
      key: row.key,
      file: row.file,
      quantum: row.quantum,
      lean: leanHrefOf('/theorems'),
    }
  })
}

/** Occupancy constructor keys this desk cites. Traitors if missing from the Lean register. */
export const occupancyTheoremLeadsOf = occupancyStandingLeadsOf

const quantumFileFirst = (a: string, b: string): number => {
  if (a === QUANTUM_FILE && b !== QUANTUM_FILE) return -1
  if (b === QUANTUM_FILE && a !== QUANTUM_FILE) return 1
  return a < b ? -1 : a > b ? 1 : 0
}

/** Occupancy of Lean theorems. Leads are the Lean register. Mint empty. Traitors are leftovers. */
export const qpuUnrealTheoremsOf = () => {
  const inner = qpuLeanTheoremsOf()
  const posted = [...inner.publications.leads].sort((a, b) => {
    const files = quantumFileFirst(a.file, b.file)
    return files !== 0 ? files : a.key < b.key ? -1 : a.key > b.key ? 1 : 0
  })
  const quantum = quantumOf()
  const leads = posted.map((lead) => ({
    key: lead.key,
    role: lead.role,
    file: lead.file,
    claim: lead.claim,
    axiom: { file: lead.file, href: axiomHrefOf(lead.file) },
    quantum: lead.file === QUANTUM_FILE,
    prior: lead.prior,
    doi: lead.doi,
    captain: lead.captain,
    orcid: lead.orcid,
    zenodo: lead.zenodo === true,
    share: lead.share === 'elsewhere' ? 'elsewhere' as const : false as const,
  }))
  const registered = new Set(inner.publications.leads.map((row) => row.key))
  const traitors = occupancyTheoremLeadsOf().filter((row) => !registered.has(row.key)).map((row) => row.key)
  const holds =
    inner.holds === true &&
    qpuLeanTheoremsHolds(inner) &&
    inner.publications.host === 'lean.uuidna.com' &&
    inner.publications.doi.verified === true &&
    inner.publications.doi.redirect === 'referer' &&
    inner.publications.media.zenodo.publication === true &&
    inner.publications.media.elsewhere.every((row) => row.share === true && row.url === inner.publications.doi.referer) &&
    inner.publications.open.host === 'prove2.me' &&
    inner.publications.open.status === 'Open' &&
    inner.publications.open.captain === null &&
    leads.length === inner.publications.leads.length &&
    leads.length >= VE_FACES &&
    traitors.length === 0 &&
    leads.every((row) => {
      const prior = new URL(row.prior)
      return (
        registered.has(row.key) &&
        prior.protocol === 'https:' &&
        prior.hostname === 'uuidna.com' &&
        prior.pathname === `/theorem/${row.key}` &&
        row.file.endsWith('.lean') &&
        row.doi === UUIDNA_DOI &&
        row.captain === CAPTAIN &&
        row.orcid === ORCID &&
        row.zenodo === true &&
        row.share === 'elsewhere' &&
        row.axiom.file === row.file &&
        row.axiom.href === axiomHrefOf(row.file) &&
        row.quantum === (row.file === QUANTUM_FILE)
      )
    }) &&
    quantum.keys.length === occupancyQuantumKeysOf().length &&
    leads[0]?.file === QUANTUM_FILE
  const lines = discoveryLinesOf(leads)
  const lineHold =
    lines.length === leads.length &&
    lines.length >= VE_FACES &&
    lines.some((l) => l.quantum === true) &&
    lines.every((l) => {
      const from = new URL(l.from)
      const to = new URL(l.to)
      const lean = new URL(l.lean)
      return (
        from.protocol === 'https:' &&
        to.protocol === 'https:' &&
        lean.protocol === 'https:' &&
        from.hostname === 'uuidna.com' &&
        to.hostname === 'uuidna.com' &&
        lean.hostname === LEAN_PUB &&
        !from.hostname.includes('*') &&
        to.pathname === `/theorem/${l.key}` &&
        from.pathname === `/lean/${l.file}` &&
        lean.pathname === '/theorems'
      )
    })
  const format = {
    roles: ['is', 'can', 'may'] as const,
    proof: 'https' as const,
    file: '.lean' as const,
    claim: true as const,
  }
  const formatHold =
    leads.every((row) =>
      (format.roles as readonly string[]).includes(row.role) &&
      row.prior.startsWith('https://uuidna.com/theorem/') &&
      row.file.endsWith(format.file) &&
      row.claim.length > 0,
    )
  return {
    ...inner,
    kind: 'theorems' as const,
    holds: holds && lineHold && formatHold,
    derived: 'lean' as const,
    traitors,
    quantum,
    format,
    lines,
    leads,
  }
}

export const qpuUnrealTheoremsHolds = (t = qpuUnrealTheoremsOf()): boolean =>
  t.holds === true &&
  t.kind === 'theorems' &&
  t.mint.seat === 'empty' &&
  t.derived === 'lean' &&
  t.traitors.length === 0 &&
  t.faces.length === VE_FACES &&
  t.leads.length === t.publications.leads.length &&
  t.leads.length >= VE_FACES &&
  t.publications.host === 'lean.uuidna.com' &&
  t.publications.kind === 'register' &&
  t.publications.doi.sealed === true &&
  t.publications.doi.captain === CAPTAIN &&
  t.publications.doi.verified === true &&
  t.publications.doi.redirect === 'referer' &&
  t.publications.media.initiate === true &&
  t.publications.media.url === t.publications.doi.referer &&
  t.publications.media.zenodo.publication === true &&
  t.publications.open.host === 'prove2.me' &&
  t.publications.open.status === 'Open' &&
  t.publications.open.captain === null &&
  t.leads[0]!.file === QUANTUM_FILE &&
  t.leads[0]!.quantum === true &&
  t.quantum.file === QUANTUM_FILE &&
  t.quantum.amplitudes === qpuTwoNOf(VE_FACES) &&
  t.quantum.merge === true &&
  t.quantum.interact === true &&
  t.quantum.stroke.length > 0 &&
  t.format.proof === 'https' &&
  t.format.file === '.lean' &&
  t.format.roles.length === 3 &&
  t.lines.length === t.leads.length &&
  t.lines.some((l) => l.quantum === true && l.file === QUANTUM_FILE) &&
  t.lines.every((l) => l.lean.startsWith('https://lean.uuidna.com/') && l.to.includes(`/theorem/${l.key}`)) &&
  t.faces.every((row, i) => {
    const page = qpuHexPageOf(i)
    return (
      row.name === page.glagolitic &&
      row.glue === row.name &&
      row.latex === page.latex &&
      row.hex === page.hex &&
      row.rosetta === page.hex &&
      row.payload === page.hex
    )
  }) &&
  t.leads.every((row) =>
    row.prior === theoremHrefOf(row.key) &&
    row.axiom.href === axiomHrefOf(row.file) &&
    row.doi === UUIDNA_DOI &&
    row.captain === CAPTAIN &&
    row.zenodo === true &&
    row.share === 'elsewhere' &&
    t.publications.leads.some((lead) =>
      lead.key === row.key && lead.prior === row.prior && lead.doi === row.doi && lead.captain === row.captain,
    ),
  ) &&
  qpuLeanTheoremsHolds(t)
