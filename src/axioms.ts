// axioms — occupancy of Lean axioms. JSON replica; HTML points at lean.uuidna.com.
// Occupancy leads fuse cited axiom files onto named uuidna.com/lean doors. Axiom empty.
// Axioms draw attention when explained with theorems and visualised in quantum, and vice versa.
import './licence.js'
import { VE_FACES, qpuHexPageOf, qpuStarStrokeOf, qpuSuperpositionsOf, qpuTwoNOf } from './hologram.js'
import {
  LEAN_HOST, THEOREM_HOST, occupancyQuantumKeysOf, occupancyQuantumVisualOf, qpuStandingFilesOf, standingByFileOf,
} from './standing.js'
export {
  LEAN_AXIOM_FACES as UNREAL_AXIOM_FACES,
  LEAN_AXIOM_CENSUS as UNREAL_AXIOM_CENSUS,
  LEAN_AXIOM_METHODS as UNREAL_AXIOM_METHODS,
  LEAN_AXIOM_TRACKS as UNREAL_AXIOM_TRACKS,
} from '@uuidna/lean'
import { qpuLeanAxiomsHolds, qpuLeanAxiomsOf } from '@uuidna/lean'

const QUANTUM_FILE = 'Quantum.lean'
const LEAN_PUB = 'lean.uuidna.com'

const axiomHrefOf = (file: string): string => `${LEAN_HOST}/${file}`
const theoremHrefOf = (key: string): string => new URL(key, `${THEOREM_HOST}/`).href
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

/** Complex occupancy lines. Each axiom fans onto theorem discoveries. */
const discoveryLinesOf = (leads: readonly {
  file: string
  href: string
  quantum: boolean
  theorems: readonly { key: string; prior: string }[]
}[]) => {
  const stroke = qpuStarStrokeOf()
  const tiles = qpuSuperpositionsOf()
  const lines: {
    face: number
    door: number
    referer: number
    bend: number
    from: string
    to: string
    key: string
    file: string
    quantum: boolean
    lean: string
  }[] = []
  let n = 0
  for (const row of leads) {
    for (const t of row.theorems) {
      const face = n % VE_FACES
      const tile = tiles[face]!
      lines.push({
        face,
        door: tile.door,
        referer: tile.referer,
        bend: stroke[n % stroke.length]!,
        from: row.href,
        to: t.prior,
        key: t.key,
        file: row.file,
        quantum: row.quantum,
        lean: leanHrefOf('/axioms'),
      })
      n += 1
    }
  }
  return lines
}

/** Lean standing files. Quantum.lean first. Occupancy files that are not Lean are traitors. */
export const occupancyAxiomLeadsOf = (): readonly string[] => {
  const files = [...qpuStandingFilesOf()]
  return files.sort((a, b) => {
    if (a === QUANTUM_FILE && b !== QUANTUM_FILE) return -1
    if (b === QUANTUM_FILE && a !== QUANTUM_FILE) return 1
    return a < b ? -1 : a > b ? 1 : 0
  })
}

/** Occupancy of Lean axioms. Each wing is a standing .lean file. Axiom empty. */
export const qpuUnrealAxiomsOf = () => {
  const inner = qpuLeanAxiomsOf()
  const quantum = quantumOf()
  const leanFiles = new Set(qpuStandingFilesOf())
  const leads = occupancyAxiomLeadsOf().map((file) => {
    const row = standingByFileOf(file)[0]!
    return {
      file: row.file,
      href: row.href,
      quantum: row.file === QUANTUM_FILE,
      theorems: row.theorems.map((s) => ({
        key: s.key,
        role: s.role,
        claim: s.claim,
        prior: theoremHrefOf(s.key),
      })),
    }
  })
  const traitors = leads.map((row) => row.file).filter((file) => !leanFiles.has(file))
  const holds =
    inner.holds === true &&
    qpuLeanAxiomsHolds(inner) &&
    leads.length === qpuStandingFilesOf().length &&
    leads.length > 0 &&
    leads[0]?.file === QUANTUM_FILE &&
    traitors.length === 0 &&
    quantum.keys.length === occupancyQuantumKeysOf().length &&
    leads.every((row) => {
      const u = new URL(row.href)
      return (
        u.protocol === 'https:' &&
        u.hostname === 'uuidna.com' &&
        u.pathname === `/lean/${row.file}` &&
        row.file.endsWith('.lean') &&
        row.href === axiomHrefOf(row.file) &&
        row.theorems.length > 0 &&
        row.theorems.every((t) => new URL(t.prior).pathname === `/theorem/${t.key}`) &&
        (row.file === QUANTUM_FILE) === row.quantum
      )
    })
  const lines = discoveryLinesOf(leads)
  const lineHold =
    lines.length > leads.length &&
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
        to.pathname === `/theorem/${l.key}` &&
        from.pathname === `/lean/${l.file}` &&
        lean.pathname === '/axioms'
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
      row.file.endsWith(format.file) &&
      row.theorems.every((t) =>
        (format.roles as readonly string[]).includes(t.role) &&
        t.prior.startsWith('https://uuidna.com/theorem/') &&
        t.claim.length > 0,
      ),
    )
  return {
    ...inner,
    kind: 'axioms' as const,
    holds: holds && lineHold && formatHold,
    derived: 'lean' as const,
    traitors,
    quantum,
    format,
    lines,
    leads,
  }
}

export const qpuUnrealAxiomsHolds = (a = qpuUnrealAxiomsOf()): boolean =>
  a.holds === true &&
  a.kind === 'axioms' &&
  a.axiom.seat === 'empty' &&
  a.derived === 'lean' &&
  a.traitors.length === 0 &&
  a.faces.length === VE_FACES &&
  a.leads.length === occupancyAxiomLeadsOf().length &&
  a.leads[0]!.file === QUANTUM_FILE &&
  a.leads[0]!.quantum === true &&
  a.quantum.file === QUANTUM_FILE &&
  a.quantum.amplitudes === qpuTwoNOf(VE_FACES) &&
  a.quantum.merge === true &&
  a.quantum.interact === true &&
  a.format.proof === 'https' &&
  a.format.file === '.lean' &&
  a.format.roles.length === 3 &&
  a.lines.length > a.leads.length &&
  a.lines.some((l) => l.quantum === true && l.file === QUANTUM_FILE) &&
  a.lines.every((l) => l.lean.startsWith('https://lean.uuidna.com/') && l.to.includes(`/theorem/${l.key}`)) &&
  a.faces.every((row, i) => {
    const page = qpuHexPageOf(i)
    return (
      row.glue === page.glagolitic &&
      row.latex === page.latex &&
      row.hex === page.hex &&
      row.rosetta === page.hex &&
      row.payload === page.hex &&
      row.name.endsWith('.lean')
    )
  }) &&
  a.leads[0]!.href.startsWith(`${LEAN_HOST}/`) &&
  qpuLeanAxiomsHolds(a)
