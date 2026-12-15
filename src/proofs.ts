import './licence.js'
import { qpuProofsOf as leanProofsOf, qpuQuantumHolds, qpuQuantumOf, type QpuReceipt } from '@uuidna/lean'
import { qpuPqcHolds, qpuPqcOf } from './pqc.js'

export type { QpuReceipt } from '@uuidna/lean'

/**
 * Lean's constructor census, plus the occupancy's pqc and quantum readings (qpu's proofs carried these until qpu removed them).
 * Complete as an occupancy: lean's compliance claim belongs to lean's own host, so it is reported, not required.
 */
export const qpuProofsOf = (receipt?: QpuReceipt) => {
  const lean = leanProofsOf(receipt)
  const pqc = qpuPqcOf()
  const quantum = qpuQuantumOf()
  const concept = {
    ...lean.concept,
    when: quantum.when,
    pqc: pqc.holds,
    quantum: quantum.holds,
    pure: quantum.pure,
    agnostic: quantum.agnostic,
    live: quantum.live,
    working: quantum.working,
    possibilities: quantum.possibilities,
  }
  const occupancyOk =
    concept.when === 'never' &&
    concept.pqc === true &&
    qpuPqcHolds(pqc) &&
    concept.quantum === true &&
    qpuQuantumHolds(quantum) &&
    concept.possibilities === concept.amplitudes
  return { ...lean, concept, complete: lean.occupancy && occupancyOk }
}
