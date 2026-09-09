// solutions — uuidna involutes error correction from the harmonic perspective.
// Drift is explained by Lean theorem/axiom ratios. Mint empty. Hardware any.
import './licence.js'
import {
  HEXBIT_BITS, QPU_HOST, QPU_SHADCN_RAYS, RAYS, TRINITY,
  qpuDirectionOf, qpuPageFoldOf, qpuPageScanOf, qpuSeatOf, qpuTwoNOf,
} from './hologram.js'
import { qpuCompareHolds, qpuCompareOf, qpuUnrealEntropyHolds, qpuUnrealEntropyOf, qpuUnrealSpeedHolds, qpuUnrealSpeedOf } from './metrics.js'
import { qpuUnrealTheoremsHolds, qpuUnrealTheoremsOf } from './theorems.js'
import { qpuUnrealAxiomsHolds, qpuUnrealAxiomsOf } from './axioms.js'

/** Seven self-healing fold habits. One ray each. Cancer is unfolded code, never a person. */
export const UNREAL_FOLD_HABITS = QPU_SHADCN_RAYS.map((rung, ray) => ({
  ray,
  rung,
  heal: 'fold' as const,
}))

const namedHttpsOf = (host: string, path: string): string => {
  if (!host.includes('.') || host.includes('*') || path.includes('*') || !path.startsWith('/')) {
    throw new Error('fuse: named door only')
  }
  const u = new URL(path, `https://${host}/`)
  if (u.protocol !== 'https:' || u.hostname !== host) throw new Error('fuse: named domain only')
  return u.href
}

/** Uuidna involutes error correction in harmony. Solutions explain drift with Lean theorem/axiom ratios. */
export const qpuUnrealSolutionsOf = () => {
  const theorems = qpuUnrealTheoremsOf()
  const axioms = qpuUnrealAxiomsOf()
  const entropy = qpuUnrealEntropyOf()
  const compare = qpuCompareOf()
  const speed = qpuUnrealSpeedOf()
  const heading = qpuDirectionOf()
  const page = qpuPageScanOf()
  const drifted = compare.filter((row) => row.value !== row.peer)
  const n = theorems.leads.length
  const d = axioms.leads.length
  const per = d === 0 ? 0 : (n / d) | 0
  const rest = d === 0 ? n : n % d
  const ratio = { theorems: n, axioms: d, per, rest }
  const traitors = [...theorems.traitors, ...axioms.traitors]
  const sphere = qpuTwoNOf(0) + RAYS
  const harmonic = {
    n: RAYS,
    k: HEXBIT_BITS,
    parity: TRINITY,
    codewords: qpuTwoNOf(HEXBIT_BITS),
    space: qpuTwoNOf(RAYS),
    sphere,
  }
  const involute =
    entropy.involution === true &&
    entropy.harmony === true &&
    entropy.fuse === 0
  const drift = {
    rows: drifted.length,
    names: drifted.map((row) => row.name),
    explained: drifted.length === 0,
    by: 'theorem/axiom ratio' as const,
  }
  const habits = UNREAL_FOLD_HABITS.map((h) => {
    const seat = page.seats[h.ray]!
    const folded = qpuPageFoldOf(seat)
    return { ...h, seat, folded, heals: folded }
  })
  const cancer = {
    kind: 'code' as const,
    person: false as const,
    forming:
      page.holds !== true ||
      traitors.length > 0 ||
      drift.explained !== true ||
      heading.temperature.morph !== 0,
  }
  const href = namedHttpsOf(QPU_HOST, '/solutions')
  const quantum = theorems.quantum
  const format = theorems.format
  const lines = axioms.lines
  const leads = theorems.leads
  const wings = axioms.leads
  const holds =
    qpuUnrealTheoremsHolds(theorems) &&
    qpuUnrealAxiomsHolds(axioms) &&
    qpuUnrealEntropyHolds(entropy) &&
    qpuUnrealSpeedHolds(speed) &&
    qpuCompareHolds(compare) &&
    involute === true &&
    drift.explained === true &&
    cancer.forming === false &&
    cancer.person === false &&
    habits.length === RAYS &&
    UNREAL_FOLD_HABITS.length === RAYS &&
    habits.every((h) => h.heals === true && h.folded === true) &&
    page.holds === true &&
    heading.temperature.morph === 0 &&
    heading.heading === 'inner' &&
    drift.rows === 0 &&
    traitors.length === 0 &&
    theorems.derived === 'lean' &&
    axioms.derived === 'lean' &&
    d > 0 &&
    n >= d &&
    per * d + rest === n &&
    harmonic.n === RAYS &&
    harmonic.k === HEXBIT_BITS &&
    harmonic.parity === TRINITY &&
    harmonic.parity === RAYS - HEXBIT_BITS &&
    harmonic.codewords * harmonic.sphere === harmonic.space &&
    quantum.merge === true &&
    quantum.interact === true &&
    quantum.file === 'Quantum.lean' &&
    format.proof === 'https' &&
    format.file === '.lean' &&
    leads.length === n &&
    leads[0]?.file === 'Quantum.lean' &&
    wings.length === d &&
    wings[0]?.file === 'Quantum.lean' &&
    lines.length > d &&
    qpuSeatOf().seat === 'empty'
  return {
    kind: 'solutions' as const,
    software: 'uuidna' as const,
    perspective: 'harmonic' as const,
    correction: 'error' as const,
    involute,
    harmonic,
    ratio,
    drift,
    habits,
    cancer,
    temperature: heading.temperature,
    heading: heading.heading,
    speed: { holds: speed.holds, magnitudes: speed.magnitudes, from: speed.from },
    traitors,
    derived: 'lean' as const,
    entropy,
    quantum,
    format,
    lines,
    leads,
    wings,
    theorems: { n, host: theorems.publications.host, holds: theorems.holds },
    axioms: { n: d, host: 'lean.uuidna.com', holds: axioms.holds },
    holds,
    when: 'never' as const,
    fetches: 0 as const,
    hardware: 'any' as const,
    binds: false as const,
    seat: qpuSeatOf().seat,
    streaming: { href },
  }
}

export const qpuUnrealSolutionsHolds = (s = qpuUnrealSolutionsOf()): boolean =>
  s.holds === true &&
  s.kind === 'solutions' &&
  s.software === 'uuidna' &&
  s.perspective === 'harmonic' &&
  s.correction === 'error' &&
  s.involute === true &&
  s.drift.explained === true &&
  s.drift.rows === 0 &&
  s.drift.by === 'theorem/axiom ratio' &&
  s.cancer.forming === false &&
  s.cancer.person === false &&
  s.cancer.kind === 'code' &&
  s.habits.length === RAYS &&
  s.habits.every((h) => h.heals === true && h.rung === QPU_SHADCN_RAYS[h.ray]) &&
  s.heading === 'inner' &&
  s.temperature.morph === 0 &&
  s.speed.holds === true &&
  s.derived === 'lean' &&
  s.traitors.length === 0 &&
  s.ratio.per * s.ratio.axioms + s.ratio.rest === s.ratio.theorems &&
  s.harmonic.codewords * s.harmonic.sphere === s.harmonic.space &&
  s.harmonic.n === RAYS &&
  s.harmonic.k === HEXBIT_BITS &&
  s.quantum.merge === true &&
  s.quantum.interact === true &&
  s.quantum.file === 'Quantum.lean' &&
  s.format.proof === 'https' &&
  s.format.file === '.lean' &&
  s.leads.length === s.ratio.theorems &&
  s.wings.length === s.ratio.axioms &&
  s.leads[0]!.file === 'Quantum.lean' &&
  s.wings[0]!.file === 'Quantum.lean' &&
  s.lines.length > s.ratio.axioms &&
  s.lines.every((l) => l.lean.startsWith('https://lean.uuidna.com/') && l.to.includes(`/theorem/${l.key}`)) &&
  s.leads.every((row) =>
    row.prior.startsWith('https://uuidna.com/theorem/') &&
    row.file.endsWith('.lean') &&
    (s.format.roles as readonly string[]).includes(row.role),
  ) &&
  s.hardware === 'any' &&
  s.binds === false &&
  s.seat === 'empty' &&
  qpuUnrealEntropyHolds(s.entropy)
