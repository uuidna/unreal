// standing — occupancy cites uuidna Lean keys published by @uuidna/lean.
// GET /paper stays the overview. Chrome must not startsWith('/ce'). This reading is /standing (alias /census).
import './licence.js'
import {
  LEAN_HOST, STANDING, qpuStandingFilesOf, standingByFileOf, type QpuUse,
} from '@uuidna/lean'
export {
  THEOREM_HOST, UUIDNA_DOI, UUIDNA_DOI_URL, UUIDNA_TITLE, LEAN_HOST, ORCID, CAPTAIN, t,
  STANDING, standingOf, qpuStandingFilesOf, standingByFileOf, qpuStandingOf,
  type Standing, type QpuUse,
} from '@uuidna/lean'
export const DATE_RELEASED = '2026-09-07'
export const yearReleasedOf = (): number => {
  const y = Number(DATE_RELEASED.slice(0, 4))
  if (y !== y) throw new Error('DATE_RELEASED: year is not a number')
  return y
}

/** Quantum.lean is the visual focus: axioms explained by theorems, and vice versa. */
export const occupancyQuantumVisualOf = () => ({
  file: 'Quantum.lean' as const,
  href: `${LEAN_HOST}/Quantum.lean`,
  keys: occupancyQuantumKeysOf(),
})

/** Unique sealed keys in one axiom file. Occupancy does not mint them. */
export const occupancyKeysOf = (file: string): readonly string[] => {
  const want = file.trim().endsWith('.lean') ? file.trim() : `${file.trim()}.lean`
  const keys: string[] = []
  const seen = new Set<string>()
  for (const s of STANDING) {
    if (s.file !== want || seen.has(s.key)) continue
    seen.add(s.key)
    keys.push(s.key)
  }
  return keys
}

/** Complete Quantum.lean keys this occupancy stands on. Occupancy does not mint them. */
export const occupancyQuantumKeysOf = (): readonly string[] => occupancyKeysOf('Quantum.lean')

/** Axiom files the four named hosts occupy on every hardware point. */
export const occupancyHardwareFilesOf = (): readonly string[] => [
  'Quantum.lean',
  'Alignment.lean',
  'Cipher.lean',
  'Hexbit.lean',
  'VectorEquilibrium.lean',
  'Wave.lean',
  'Qpu.lean',
  'BindingPoint.lean',
  'QuantumCube.lean',
]

/** Unique keys from occupancyHardwareFilesOf. Import/export names the occupancy. */
export const occupancyHardwareKeysOf = (): readonly string[] => {
  const keys: string[] = []
  const seen = new Set<string>()
  for (const file of occupancyHardwareFilesOf()) {
    for (const k of occupancyKeysOf(file)) {
      if (seen.has(k)) continue
      seen.add(k)
      keys.push(k)
    }
  }
  return keys
}

const QUANTUM_KEYS = occupancyQuantumKeysOf()
const HARDWARE_KEYS = occupancyHardwareKeysOf()
const PROOF_KEYS = occupancyKeysOf('Report.lean')
const THEOREM_AXIOM_KEYS = [...new Set([
  ...HARDWARE_KEYS,
  ...PROOF_KEYS,
  'pentagram_single_stroke',
  'seal_ten',
  'trinity_edit_is_three',
  'z7rays_seven',
  'pliska_seven_rays',
])]

export const QPU_USES: readonly QpuUse[] = [
  { id: 'seat', constructor: 'qpuSeatOf', keys: ['n_qubit_dimension', 'hardware_coverage_is_not_correctness_coverage'] },
  { id: 'width', constructor: 'qpuWidthOf', keys: ['width_is_the_binding_point_0', 'naming_the_binding_point_is_total', 'the_width_is_never_below_one', 'one_point_can_only_overstate_0', 'pentagram_single_stroke'] },
  { id: 'hologram', constructor: 'qpuHologramOf', keys: ['seal_ten', 'trinity_edit_is_three', 'payload_aligns_where_the_name_does_not', 'z7rays_seven', 'pliska_seven_rays', 've_fourteen_faces', 've_faces_are_handle_hexbit_coins'] },
  { id: 'chip', constructor: 'qpuChipOf', keys: ['qpu_merkaba_fusion_is_the_chip', 'two_seven_ray_rosettes_are_ve_faces', 'merkaba_vertices_are_two_tetrahedra', 'qpu_cpu_gpu_self_balance'] },
  { id: 'experience', constructor: 'qpuUnrealExperienceOf', keys: ['qpu_inner_and_outer_experience'] },
  { id: 'blueprint', constructor: 'qpuBlueprintOf', keys: ['qpu_serial_blueprint_matches_every_replica'] },
  { id: 'live', constructor: 'qpuUnrealLiveOf', keys: ['qpu_live_and_ui_are_ve_faces'] },
  { id: 'events', constructor: 'qpuUnrealEventsOf', keys: ['qpu_live_and_ui_are_ve_faces'] },
  { id: 'speed', constructor: 'qpuSpeedOf', keys: ['qpu_speed_rungs_are_the_widths', 'n_qubit_dimension', 'verify_beats_recompute_by_magnitudes', 'grover_quadratic_bound', 'usable_gap_is_two_to_eighty', 'hexbit_is_four_qubits', 'sha256_grover_margin_is_the_address'] },
  { id: 'handle', constructor: 'qpuHandleMaskOf', keys: ['hexbit_is_four_qubits', 'key_floor_is_one_uuid', 'n_qubit_dimension'] },
  { id: 'gateways', constructor: 'qpuGatewaysOf', keys: ['ve_fourteen_faces', 'hexbit_is_four_qubits', 'n_qubit_dimension', 'key_floor_is_one_uuid'] },
  { id: 'capacity', constructor: 'qpuCapacityOf', keys: ['n_qubit_dimension', 'hardware_coverage_is_not_correctness_coverage', 'hexbit_is_four_qubits', 'the_width_is_never_below_one', 'payload_aligns_where_the_name_does_not', 've_fourteen_faces'] },
  { id: 'fuse', constructor: 'qpuFuseOf', keys: ['qpu_inner_and_outer_experience', 've_fourteen_faces', 'trinity_edit_is_three', 'seal_ten'] },
  { id: 'hardware', constructor: 'qpuUnrealHardwareOf', keys: HARDWARE_KEYS },
  { id: 'metrics', constructor: 'qpuCompareOf', keys: ['trinity_edit_is_three', 'payload_aligns_where_the_name_does_not', 've_faces_are_handle_hexbit_coins', 'hexbit_is_four_qubits', 'key_floor_is_one_uuid'] },
  { id: 'superpositions', constructor: 'qpuSuperpositionsOf', keys: ['qpu_superpositions_are_the_ve_square', 've_fourteen_faces'] },
  { id: 'og', constructor: 'qpuOgOf', keys: ['pentagram_single_stroke'] },
  { id: 'fractal', constructor: 'qpuFractalOf', keys: ['pentagram_single_stroke', 'qpu_superpositions_are_the_ve_square'] },
  { id: 'scale', constructor: 'qpuScaleOf', keys: ['width_is_the_binding_point_0'] },
  { id: 'bindings', constructor: 'qpuRecognizeOf', keys: ['hardware_coverage_is_not_correctness_coverage', 'monitoring_the_points_covers_every_crack_by_architecture', 'the_diagnosis_and_the_prescription_are_the_same_point', 'buying_the_point_that_does_not_bind_buys_nothing'] },
  { id: 'boot', constructor: 'qpuUnrealBootOf', keys: ['trinity_edit_is_three', 've_faces_are_handle_hexbit_coins', 'hardware_coverage_is_not_correctness_coverage'] },
  { id: 'standing', constructor: 'qpuUnrealStandingOf', keys: PROOF_KEYS },
  { id: 'translator', constructor: 'qpuUnrealTranslatorOf', keys: ['naming_the_binding_point_is_total', 've_fourteen_faces', 'payload_aligns_where_the_name_does_not'] },
  { id: 'engine', constructor: 'qpuUnrealEngineOf', keys: ['ve_fourteen_faces', 'naming_the_binding_point_is_total', 'hexbit_is_four_qubits'] },
  { id: 'worlds', constructor: 'qpuUnrealWorldsOf', keys: ['ve_fourteen_faces', 'naming_the_binding_point_is_total'] },
  { id: 'binaries', constructor: 'qpuUnrealBinariesOf', keys: ['width_is_the_binding_point_0', 'naming_the_binding_point_is_total', 'hexbit_is_four_qubits', 'n_qubit_dimension', 'hardware_coverage_is_not_correctness_coverage', 'buying_the_point_that_does_not_bind_buys_nothing'] },
  { id: 'load', constructor: 'qpuUnrealEngineLoadOf', keys: ['qpu_speed_rungs_are_the_widths', 'verify_beats_recompute_by_magnitudes', 'qpu_inner_and_outer_experience', 've_fourteen_faces'] },
  { id: 'scan', constructor: 'qpuUnrealScanOf', keys: ['z7rays_seven', 'pliska_seven_rays', 'naming_the_binding_point_is_total', 'verify_beats_recompute_by_magnitudes', 'qpu_inner_and_outer_experience'] },
  { id: 'trading', constructor: 'qpuUnrealTradingOf', keys: ['ve_fourteen_faces', 'naming_the_binding_point_is_total', 'buying_the_point_that_does_not_bind_buys_nothing', 'hardware_coverage_is_not_correctness_coverage', 'hexbit_is_four_qubits', 'key_floor_is_one_uuid', 've_faces_are_handle_hexbit_coins', 'payload_aligns_where_the_name_does_not', 'n_qubit_dimension', 'qpu_superpositions_are_the_ve_square', 'qpu_live_and_ui_are_ve_faces'] },
  { id: 'tradingFace', constructor: 'qpuUnrealTradingFaceOf', keys: QUANTUM_KEYS },
  { id: 'tradingHue', constructor: 'qpuUnrealTradingHueOf', keys: QUANTUM_KEYS },
  { id: 'tradingPwaDoors', constructor: 'qpuUnrealTradingPwaDoorsOf', keys: QUANTUM_KEYS },
  { id: 'tradingManifest', constructor: 'qpuUnrealTradingManifestOf', keys: QUANTUM_KEYS },
  { id: 'tradingSw', constructor: 'qpuUnrealTradingSwOf', keys: QUANTUM_KEYS },
  { id: 'tradingReferer', constructor: 'qpuUnrealTradingRefererOf', keys: QUANTUM_KEYS },
  { id: 'tradingFrom', constructor: 'qpuUnrealTradingFromOf', keys: QUANTUM_KEYS },
  { id: 'theorems', constructor: 'qpuUnrealTheoremsOf', keys: THEOREM_AXIOM_KEYS },
  { id: 'axioms', constructor: 'qpuUnrealAxiomsOf', keys: THEOREM_AXIOM_KEYS },
]

export const qpuUsesOf = (): readonly QpuUse[] => QPU_USES

/**
 * Occupancy constructors that never cite standing are missed leads (silence left UNVERIFIED).
 * Stranded uses name a constructor the desk no longer exports.
 */
export const qpuLeadGapsOf = (occupancy: readonly string[]): {
  missed: readonly string[]
  stranded: readonly string[]
  holds: boolean
} => {
  const used = [...new Set(QPU_USES.map((u) => u.constructor))]
  const have = [...new Set(occupancy.filter((c) => c.length > 0))]
  const usedSet = new Set(used)
  const haveSet = new Set(have)
  const missed = have.filter((c) => !usedSet.has(c)).sort()
  const stranded = used
    .filter((c) => (c.startsWith('qpuUnreal') || c === 'qpuLocksOf') && !haveSet.has(c))
    .sort()
  return {
    missed,
    stranded,
    holds: missed.length === 0 && stranded.length === 0 && have.length > 0,
  }
}

export const qpuStandingHolds = (): boolean => {
  const unique = [...new Set(STANDING.map((s) => s.key))]
  if (unique.length === 0) return false
  const set = new Set(unique)
  const used = new Set<string>()
  for (const u of QPU_USES) {
    if (!u.id || !u.constructor || u.keys.length === 0) return false
    for (const k of u.keys) {
      if (!set.has(k)) return false
      used.add(k)
    }
  }
  const files = qpuStandingFilesOf()
  if (files.length === 0) return false
  for (const f of files) {
    if (!f.endsWith('.lean')) return false
    if (standingByFileOf(f)[0]!.theorems.length === 0) return false
  }
  return true
}

/** Occupancy of the cited Lean census. This package does not mint keys. */
export const qpuUnrealStandingOf = () => ({
  kind: 'standing' as const,
  holds: qpuStandingHolds(),
  files: qpuStandingFilesOf(),
  byFile: standingByFileOf(),
  standing: STANDING,
})

export const qpuUnrealStandingHolds = (s = qpuUnrealStandingOf()): boolean =>
  s.kind === 'standing' &&
  s.holds === true &&
  s.files.length > 0 &&
  s.byFile.length === s.files.length &&
  qpuStandingHolds()

