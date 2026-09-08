// axioms — occupancy of Lean axioms. JSON replica; HTML points at lean.uuidna.com.
// Occupancy leads fuse cited axiom files onto named uuidna.com/lean doors. Axiom empty.
import './licence.js'
import { VE_FACES } from './hologram.js'
import { LEAN_HOST, QPU_USES, STANDING, standingByFileOf } from './standing.js'
export {
  LEAN_AXIOM_FACES as UNREAL_AXIOM_FACES,
  LEAN_AXIOM_CENSUS as UNREAL_AXIOM_CENSUS,
  LEAN_AXIOM_METHODS as UNREAL_AXIOM_METHODS,
  LEAN_AXIOM_TRACKS as UNREAL_AXIOM_TRACKS,
} from '@uuidna/lean'
import { qpuLeanAxiomsHolds, qpuLeanAxiomsOf } from '@uuidna/lean'

/** Unique occupancy-cited axiom files. Occupancy of the wing, not a new axiom. */
export const occupancyAxiomLeadsOf = (): readonly string[] => {
  const byKey = new Map(STANDING.map((s) => [s.key, s.file]))
  const files = new Set<string>()
  for (const u of QPU_USES) {
    if (u.id === 'theorems' || u.id === 'axioms') continue
    for (const k of u.keys) {
      const file = byKey.get(k)
      if (file) files.add(file)
    }
  }
  return [...files].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))
}

/** Occupancy of Lean axioms. Leads fuse onto Lean standing files. Axiom empty. */
export const qpuUnrealAxiomsOf = () => {
  const inner = qpuLeanAxiomsOf()
  const leads = occupancyAxiomLeadsOf().map((file) => {
    const row = standingByFileOf(file)[0]!
    return {
      file: row.file,
      href: row.href,
      theorems: row.theorems.length,
    }
  })
  const holds =
    inner.holds === true &&
    qpuLeanAxiomsHolds(inner) &&
    leads.length > 0 &&
    leads.every((row) => {
      const u = new URL(row.href)
      return (
        u.protocol === 'https:' &&
        u.hostname === 'uuidna.com' &&
        u.pathname === `/lean/${row.file}` &&
        row.file.endsWith('.lean') &&
        row.theorems > 0
      )
    })
  return {
    ...inner,
    kind: 'axioms' as const,
    holds,
    leads,
  }
}

export const qpuUnrealAxiomsHolds = (a = qpuUnrealAxiomsOf()): boolean =>
  a.holds === true &&
  a.kind === 'axioms' &&
  a.axiom.seat === 'empty' &&
  a.faces.length === VE_FACES &&
  a.leads.length > 0 &&
  a.leads[0]!.href.startsWith(`${LEAN_HOST}/`) &&
  qpuLeanAxiomsHolds(a)
