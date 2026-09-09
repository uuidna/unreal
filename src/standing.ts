// standing — occupancy cites uuidna Lean keys published by @uuidna/lean.
// GET /paper stays the overview. Chrome must not startsWith('/ce'). This reading is /standing (alias /census).
import './licence.js'
import { VE_FACES, qpuStarStrokeOf, qpuSuperpositionsOf, qpuTwoNOf } from './hologram.js'
import {
  LEAN_HOST, STANDING, THEOREM_HOST, qpuStandingFilesOf, standingByFileOf, type QpuUse, type Standing,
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
  { id: 'hologram', constructor: 'qpuHologramOf', keys: ['seal_ten', 'trinity_edit_is_three', 'payload_aligns_where_the_name_does_not', 'z7rays_seven', 'pliska_seven_rays', 've_fourteen_faces', 've_faces_are_handle_hexbit_coins', 'sha256_grover_margin_is_the_address', 'grover_quadratic_bound', 'hexbit_is_four_qubits', 'hardware_coverage_is_not_correctness_coverage'] },
  { id: 'chip', constructor: 'qpuChipOf', keys: ['qpu_merkaba_fusion_is_the_chip', 'two_seven_ray_rosettes_are_ve_faces', 'merkaba_vertices_are_two_tetrahedra', 'qpu_cpu_gpu_self_balance'] },
  { id: 'experience', constructor: 'qpuUnrealExperienceOf', keys: ['qpu_inner_and_outer_experience'] },
  { id: 'blueprint', constructor: 'qpuBlueprintOf', keys: ['qpu_serial_blueprint_matches_every_replica'] },
  { id: 'live', constructor: 'qpuUnrealLiveOf', keys: ['qpu_live_and_ui_are_ve_faces'] },
  { id: 'events', constructor: 'qpuUnrealEventsOf', keys: ['qpu_live_and_ui_are_ve_faces'] },
  { id: 'speed', constructor: 'qpuUnrealSpeedOf', keys: ['qpu_speed_rungs_are_the_widths', 'n_qubit_dimension', 'verify_beats_recompute_by_magnitudes', 'grover_quadratic_bound', 'usable_gap_is_two_to_eighty', 'hexbit_is_four_qubits', 'sha256_grover_margin_is_the_address', 'qpu_inner_and_outer_experience'] },
  { id: 'entropy', constructor: 'qpuUnrealEntropyOf', keys: ['verify_beats_recompute_by_magnitudes', 'qpu_inner_and_outer_experience', 'seal_ten', 've_fourteen_faces'] },
  { id: 'handle', constructor: 'qpuHandleMaskOf', keys: ['hexbit_is_four_qubits', 'key_floor_is_one_uuid', 'n_qubit_dimension'] },
  { id: 'gateways', constructor: 'qpuGatewaysOf', keys: ['ve_fourteen_faces', 'hexbit_is_four_qubits', 'n_qubit_dimension', 'key_floor_is_one_uuid'] },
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
  { id: 'plugin', constructor: 'qpuUnrealPluginOf', keys: ['payload_aligns_where_the_name_does_not', 'naming_the_binding_point_is_total'] },
  { id: 'find', constructor: 'qpuUnrealFindOf', keys: ['payload_aligns_where_the_name_does_not', 'naming_the_binding_point_is_total', 've_fourteen_faces', 'hexbit_is_four_qubits'] },
  { id: 'scripts', constructor: 'qpuUnrealScriptsOf', keys: ['pentagram_single_stroke', 'naming_the_binding_point_is_total'] },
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
  { id: 'theorems', constructor: 'qpuUnrealTheoremsOf', keys: THEOREM_AXIOM_KEYS },
  { id: 'axioms', constructor: 'qpuUnrealAxiomsOf', keys: THEOREM_AXIOM_KEYS },
  { id: 'cern', constructor: 'qpuUnrealCernOf', keys: ['ve_fourteen_faces', 'payload_aligns_where_the_name_does_not', 'naming_the_binding_point_is_total', 'key_floor_is_one_uuid', 'n_qubit_dimension', 'verify_beats_recompute_by_magnitudes'] },
  { id: 'solutions', constructor: 'qpuUnrealSolutionsOf', keys: [...THEOREM_AXIOM_KEYS, 'qpu_inner_and_outer_experience', 'verify_beats_recompute_by_magnitudes'] },
  { id: 'models', constructor: 'qpuUnrealModelsOf', keys: ['ve_fourteen_faces', 'hexbit_is_four_qubits', 'n_qubit_dimension', 'naming_the_binding_point_is_total', 'hardware_coverage_is_not_correctness_coverage', 'buying_the_point_that_does_not_bind_buys_nothing', 'qpu_merkaba_fusion_is_the_chip', 'qpu_inner_and_outer_experience', 'verify_beats_recompute_by_magnitudes'] },
  { id: 'codec', constructor: 'qpuUnrealCodecOf', keys: ['payload_aligns_where_the_name_does_not', 'hexbit_is_four_qubits', 'key_floor_is_one_uuid', 'n_qubit_dimension'] },
  { id: 'intruders', constructor: 'qpuUnrealIntrudersOf', keys: ['hexbit_is_four_qubits', 'payload_aligns_where_the_name_does_not', 'naming_the_binding_point_is_total', 've_fourteen_faces'] },
]

export const qpuUsesOf = (): readonly QpuUse[] => QPU_USES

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

const quantumFileFirst = (a: string, b: string): number => {
  if (a === QUANTUM_FILE && b !== QUANTUM_FILE) return -1
  if (b === QUANTUM_FILE && a !== QUANTUM_FILE) return 1
  return a < b ? -1 : a > b ? 1 : 0
}

/** Unique occupancy constructor keys. Skips theorems, axioms, CERN, and the seed find. Quantum.lean first. */
export const occupancyStandingLeadsOf = (): readonly Standing[] => {
  const byKey = new Map(STANDING.map((s) => [s.key, s]))
  const seen = new Set<string>()
  const rows: Standing[] = []
  for (const u of QPU_USES) {
    if (u.id === 'theorems' || u.id === 'axioms' || u.id === 'cern' || u.id === 'find') continue
    for (const k of u.keys) {
      if (seen.has(k)) continue
      seen.add(k)
      const row = byKey.get(k)
      if (row) rows.push(row)
    }
  }
  return rows.sort((a, b) => {
    const files = quantumFileFirst(a.file, b.file)
    return files !== 0 ? files : a.key < b.key ? -1 : a.key > b.key ? 1 : 0
  })
}

/** Unique occupancy-cited axiom files. Quantum.lean draws attention first. */
export const occupancyStandingFilesOf = (): readonly string[] =>
  [...new Set(occupancyStandingLeadsOf().map((row) => row.file))].sort(quantumFileFirst)

const censusLeadsOf = (): readonly Standing[] => {
  const seen = new Set<string>()
  const rows: Standing[] = []
  for (const s of STANDING) {
    if (seen.has(s.key)) continue
    seen.add(s.key)
    rows.push(s)
  }
  return rows.sort((a, b) => {
    const files = quantumFileFirst(a.file, b.file)
    return files !== 0 ? files : a.key < b.key ? -1 : a.key > b.key ? 1 : 0
  })
}

const discoveryLinesOf = (leads: readonly Standing[]) => {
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
      from: axiomHrefOf(row.file),
      to: theoremHrefOf(row.key),
      key: row.key,
      file: row.file,
      quantum: row.file === QUANTUM_FILE,
      lean: leanHrefOf('/theorems'),
    }
  })
}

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

/** Occupancy of the cited Lean census. Proof and format stay named HTTPS. This package does not mint keys. */
export const qpuUnrealStandingOf = () => {
  const quantum = quantumOf()
  const cited = censusLeadsOf()
  const census = cited
  const leads = census.map((row) => ({
    key: row.key,
    role: row.role,
    file: row.file,
    claim: row.claim,
    axiom: { file: row.file, href: axiomHrefOf(row.file) },
    quantum: row.file === QUANTUM_FILE,
    prior: theoremHrefOf(row.key),
  }))
  const lines = discoveryLinesOf(cited)
  const format = {
    roles: ['is', 'can', 'may'] as const,
    proof: 'https' as const,
    file: '.lean' as const,
    claim: true as const,
  }
  const formatHold =
    leads.length > 0 &&
    leads[0]?.file === QUANTUM_FILE &&
    leads.every((row) =>
      (format.roles as readonly string[]).includes(row.role) &&
      row.prior.startsWith('https://uuidna.com/theorem/') &&
      row.file.endsWith(format.file) &&
      row.claim.length > 0 &&
      row.axiom.href === axiomHrefOf(row.file) &&
      row.quantum === (row.file === QUANTUM_FILE),
    )
  const lineHold =
    lines.length === cited.length &&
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
        to.pathname === `/theorem/${l.key}` &&
        from.pathname === `/lean/${l.file}` &&
        lean.pathname === '/theorems'
      )
    })
  const leanKeys = new Set(STANDING.map((s) => s.key))
  const leanFiles = new Set(qpuStandingFilesOf())
  const traitors = {
    keys: occupancyStandingLeadsOf().filter((row) => !leanKeys.has(row.key)).map((row) => row.key),
    files: occupancyStandingFilesOf().filter((file) => !leanFiles.has(file)),
  }
  return {
    kind: 'standing' as const,
    holds: qpuStandingHolds() && formatHold && lineHold && quantum.keys.length === occupancyQuantumKeysOf().length && traitors.keys.length === 0 && traitors.files.length === 0,
    derived: 'lean' as const,
    traitors,
    files: qpuStandingFilesOf(),
    byFile: standingByFileOf(),
    standing: STANDING,
    quantum,
    format,
    lines,
    leads,
  }
}

export const qpuUnrealStandingHolds = (s = qpuUnrealStandingOf()): boolean =>
  s.kind === 'standing' &&
  s.holds === true &&
  s.derived === 'lean' &&
  s.traitors.keys.length === 0 &&
  s.traitors.files.length === 0 &&
  s.files.length > 0 &&
  s.byFile.length === s.files.length &&
  s.leads.length > 0 &&
  s.leads[0]!.file === QUANTUM_FILE &&
  s.leads[0]!.quantum === true &&
  s.quantum.file === QUANTUM_FILE &&
  s.quantum.amplitudes === qpuTwoNOf(VE_FACES) &&
  s.quantum.merge === true &&
  s.quantum.interact === true &&
  s.format.proof === 'https' &&
  s.format.file === '.lean' &&
  s.format.roles.length === 3 &&
  s.lines.length === s.leads.length &&
  s.lines.some((l) => l.quantum === true && l.file === QUANTUM_FILE) &&
  s.lines.every((l) => l.lean.startsWith('https://lean.uuidna.com/') && l.to.includes(`/theorem/${l.key}`)) &&
  s.leads.every((row) =>
    row.prior === theoremHrefOf(row.key) &&
    row.axiom.href === axiomHrefOf(row.file) &&
    (s.format.roles as readonly string[]).includes(row.role),
  ) &&
  qpuStandingHolds()

