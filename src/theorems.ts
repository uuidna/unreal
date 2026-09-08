// theorems — occupancy of Lean theorems. JSON replica; HTML points at lean.uuidna.com.
// Occupancy leads fuse constructor uses onto named uuidna.com/theorem doors. Mint empty.
import './licence.js'
import { VE_FACES } from './hologram.js'
import {
  CAPTAIN, ORCID, QPU_USES, STANDING, THEOREM_HOST, UUIDNA_DOI, type Standing,
} from './standing.js'
export {
  LEAN_THEOREM_FACES as UNREAL_THEOREM_FACES,
  LEAN_THEOREM_CENSUS as UNREAL_THEOREM_CENSUS,
  LEAN_THEOREM_METHODS as UNREAL_THEOREM_METHODS,
  LEAN_THEOREM_TRACKS as UNREAL_THEOREM_TRACKS,
} from '@uuidna/lean'
import { qpuLeanTheoremsHolds, qpuLeanTheoremsOf } from '@uuidna/lean'

const theoremHrefOf = (slug: string): string => new URL(slug, `${THEOREM_HOST}/`).href

/** Unique occupancy constructor keys, hologram-wide. Skips theorems and axioms uses. */
export const occupancyTheoremLeadsOf = (): readonly Standing[] => {
  const byKey = new Map(STANDING.map((s) => [s.key, s]))
  const seen = new Set<string>()
  const rows: Standing[] = []
  for (const u of QPU_USES) {
    if (u.id === 'theorems' || u.id === 'axioms') continue
    for (const k of u.keys) {
      if (seen.has(k)) continue
      seen.add(k)
      const row = byKey.get(k)
      if (row) rows.push(row)
    }
  }
  return rows
}

/** Occupancy of Lean theorems. Leads fuse onto the Lean register. Mint empty. */
export const qpuUnrealTheoremsOf = () => {
  const inner = qpuLeanTheoremsOf()
  const posted = new Map(inner.publications.leads.map((row) => [row.key, row]))
  const leads = occupancyTheoremLeadsOf().map((row) => {
    const lead = posted.get(row.key)
    return {
      key: row.key,
      role: row.role,
      file: row.file,
      claim: row.claim,
      prior: lead?.prior ?? '',
      doi: lead?.doi ?? '',
      captain: lead?.captain ?? '',
      orcid: lead?.orcid ?? '',
      zenodo: lead?.zenodo === true,
      share: lead?.share === 'elsewhere' ? 'elsewhere' as const : false as const,
    }
  })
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
    leads.length > 0 &&
    leads.length >= VE_FACES &&
    leads.every((row) => {
      const prior = new URL(row.prior)
      const lead = posted.get(row.key)
      return (
        lead !== undefined &&
        prior.protocol === 'https:' &&
        prior.hostname === 'uuidna.com' &&
        prior.pathname === `/theorem/${row.key}` &&
        row.file.endsWith('.lean') &&
        row.prior === lead.prior &&
        row.doi === UUIDNA_DOI &&
        row.captain === CAPTAIN &&
        row.orcid === ORCID &&
        row.zenodo === true &&
        row.share === 'elsewhere' &&
        row.doi === lead.doi &&
        row.captain === lead.captain &&
        row.orcid === lead.orcid
      )
    })
  return {
    ...inner,
    kind: 'theorems' as const,
    holds,
    leads,
  }
}

export const qpuUnrealTheoremsHolds = (t = qpuUnrealTheoremsOf()): boolean =>
  t.holds === true &&
  t.kind === 'theorems' &&
  t.mint.seat === 'empty' &&
  t.faces.length === VE_FACES &&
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
  t.leads.every((row) =>
    row.prior === theoremHrefOf(row.key) &&
    row.doi === UUIDNA_DOI &&
    row.captain === CAPTAIN &&
    row.zenodo === true &&
    row.share === 'elsewhere' &&
    t.publications.leads.some((lead) =>
      lead.key === row.key && lead.prior === row.prior && lead.doi === row.doi && lead.captain === row.captain,
    ),
  ) &&
  qpuLeanTheoremsHolds(t)
