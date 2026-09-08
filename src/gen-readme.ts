#!/usr/bin/env node
// gen-readme — README is the research paper; MANUAL is the user manual.
// Edit this file. Never hand-edit README.md or MANUAL.md.
import { spawnSync } from 'node:child_process'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import {
  BASE, COINS, HANDLE_HEXBITS, HEXBIT_BITS, QPU_HOST, QPU_POINTS, RAYS, SEAL_TEN, TETRA, TRINITY,
  UUID_HEXBITS, VE_FACES, donateUrl, qpuChipOf, qpuHologramOf, qpuSeatOf, qpuWidthOf,
} from './hologram.js'
import { type BenchRow, type CompareRow, qpuCompareOf, qpuEdgeBenchOf } from './metrics.js'
import { qpuProofsOf } from './proofs.js'
import { qpuOgSvgOf } from './og.js'
import { qpuProvidersOf } from './bindings/index.js'
import {
  LEAN_HOST, ORCID, STANDING, THEOREM_HOST, UUIDNA_DOI, UUIDNA_DOI_URL, standingOf, t,
} from './standing.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

export interface TestReceipt {
  tests: number
  pass: number
  fail: number
  skipped: number
  durationMs: number
}

export function parseTestReceipt(out: string): TestReceipt {
  const n = (re: RegExp) => Number((re.exec(out) ?? [])[1] ?? 0)
  const durationRaw = Number((/(?:ℹ|#) duration_ms (\d+(?:\.\d+)?)/.exec(out) ?? [])[1] ?? 0)
  return {
    tests: n(/(?:ℹ|#) tests (\d+)/),
    pass: n(/(?:ℹ|#) pass (\d+)/),
    fail: n(/(?:ℹ|#) fail (\d+)/),
    skipped: n(/(?:ℹ|#) skipped (\d+)/),
    durationMs: durationRaw !== durationRaw ? 0 : durationRaw | 0,
  }
}

export function runTests(): { receipt: TestReceipt; ok: boolean; out: string } {
  const files = readdirSync(join(ROOT, 'dist'), { recursive: true })
    .filter((f): f is string => typeof f === 'string' && f.endsWith('.test.js'))
    .map((f) => join(ROOT, 'dist', f))
  const r = spawnSync(process.execPath, ['--test', '--test-reporter', 'tap', ...files], {
    encoding: 'utf8',
    cwd: ROOT,
  })
  const out = `${r.stdout ?? ''}${r.stderr ?? ''}`
  const receipt = parseTestReceipt(out)
  return { receipt, ok: r.status === 0 && receipt.fail === 0 && receipt.pass === receipt.tests, out }
}

const pkgOf = (): { name: string; version: string } =>
  JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')) as { name: string; version: string }

const table = (headers: string[], rows: readonly (readonly string[])[]): string => {
  const head = `| ${headers.join(' | ')} |`
  const sep = `| ${headers.map(() => '---').join(' | ')} |`
  return [head, sep, ...rows.map((r) => `| ${r.join(' | ')} |`)].join('\n')
}

const standingTable = (role: 'is' | 'can' | 'may'): string =>
  table(
    ['Claim', 'Key', 'Lean'],
    standingOf(role).map((s) => [s.claim, t(s.key), `[\`${s.file}\`](${LEAN_HOST}/${s.file})`]),
  )

const ledgerTable = (): string =>
  table(
    ['Role', 'Claim', 'Key', 'Lean'],
    STANDING.map((s) => [s.role, s.claim, t(s.key), `[\`${s.file}\`](${LEAN_HOST}/${s.file})`]),
  )

const compareTable = (rows: readonly CompareRow[]): string =>
  table(
    ['Name', 'Formula', 'Value', 'Peer', 'Match'],
    rows.map((r) => [
      r.name,
      `\`${r.formula}\``,
      String(r.value),
      String(r.peer),
      r.value === r.peer ? 'holds' : 'FAIL',
    ]),
  )

const benchTable = (rows: readonly BenchRow[]): string =>
  table(
    ['Path', 'Status', 'Bytes', 'min µs', 'median µs', 'max µs', 'Rounds'],
    rows.map((r) => [
      `\`${r.path}\``,
      String(r.status),
      String(r.bytes),
      String(r.minUs),
      String(r.medianUs),
      String(r.maxUs),
      String(r.rounds),
    ]),
  )

const resultLine = (receipt: TestReceipt): string => {
  const duration = receipt.durationMs === 0 ? '' : ` in ${receipt.durationMs} ms`
  return receipt.fail === 0 && receipt.pass === receipt.tests
    ? `${receipt.pass}/${receipt.tests} pass${duration}`
    : `${receipt.pass}/${receipt.tests} pass · ${receipt.fail} fail${duration}`
}

export function readmeOf(
  receipt: TestReceipt,
  compare: readonly CompareRow[] = qpuCompareOf(),
  bench: readonly BenchRow[] = [],
  kind: 'repo' | 'site' = 'repo',
): string {
  const pkg = pkgOf()
  const seat = qpuSeatOf()
  const chip = qpuChipOf()
  const width = qpuWidthOf()
  const holo = qpuHologramOf()
  const points = QPU_POINTS.join(', ')
  const donate = donateUrl(`https://${QPU_HOST}`)
  const result = resultLine(receipt)
  const proofs = qpuProofsOf(receipt)
  const providers = qpuProvidersOf()
  const benchBlock = bench.length === 0
    ? '_Edge bench not included in this generation._'
    : benchTable(bench)

  return `# The QPU worker: three readings of one machine

**A research-software paper.** Package [\`${pkg.name}\`](https://github.com/uuidna/qpu) v${pkg.version}. Live worker [https://${QPU_HOST}](https://${QPU_HOST}).

Tsvetan Rouschev ([ORCID ${ORCID}](https://orcid.org/${ORCID})) · 7 September 2026 · correspondence \`ceccec@psg.bg\` · captain coins [Revolut \`${donate}\`](${donate})

Companion documents required by the software-publication norm: **[user manual](${kind === 'site' ? '/manual' : 'MANUAL.md'})** · [citation](${kind === 'site' ? '/author' : 'CITATION.cff'}) · [licence](${kind === 'site' ? 'https://creativecommons.org/licenses/by-nc-nd/4.0/' : 'LICENSE'}) · [Zenodo metadata](${kind === 'site' ? 'https://github.com/uuidna/qpu/blob/main/.zenodo.json' : '.zenodo.json'}) · [Revolut](${donate}). Proofs live on uuidna ([DOI ${UUIDNA_DOI}](${UUIDNA_DOI_URL})); this repository contains constructors, not Lean. The VitePress hologram at [https://${QPU_HOST}](https://${QPU_HOST}) computes nav, sidebar, and search upon request and paints ${holo.veFaces} × ${holo.veFaces} reflections.

## Contents

| Depth | Part | Section |
| ---: | --- | --- |
| 1 | Standing | [Standing](#standing) — desk computes; the uuidna kernel sealed |
| 1 | What it is | [What the QPU is](#what-the-qpu-is) |
| 2 | ↳ chip | [Novelty chip](#novelty-chip) — two 7-ray rosettes fused at 0 |
| 1 | What it can | [What the QPU can do](#what-the-qpu-can-do) |
| 1 | What it may | [What the QPU may do](#what-the-qpu-may-do) |
| 1 | Thesis | [Thesis](#thesis) — concept ∧ work |
| 2 | ↳ concept | [Proof of concept](#proof-of-concept) — seat · width · hologram · fused environment |
| 2 | ↳ work | [Proof of work](#proof-of-work) — identities · TAP · edge occupancy · ledger |
| 1 | Methods | [Methods](#methods) |
| 1 | Ledger | [Sealed ledger](#sealed-ledger) |
| 1 | Boundary | [What this seat is not](#what-this-seat-is-not) |
| 1 | Reproducibility | [Reproducibility](#reproducibility) |
| 1 | References | [References](#references) |

## Abstract

A quantum processing unit (QPU) in this work is three JSON readings of one classical machine plus this package's **novelty chip**: two counter-rotating ${RAYS}-ray rosettes fused at foundation ${holo.foundation}, with CPU and GPU self-balancing around the empty named seat (${t('qpu_merkaba_fusion_is_the_chip')}). The **seat** is named \`${seat.name}\` and stands \`${seat.seat}\`: it admits ${seat.admits}. The **width** is the BindingPoint pentagram ${points} — a fan-out may run as wide as the smallest of those points and no wider (${t('width_is_the_binding_point_0')}). The **hologram** is the already-sealed bit widths of uuidna, read as named planes on the first handle octet: foundation ${holo.foundation}, debit ${holo.debit}, credit ${holo.credit}, pentagram ${holo.pentagram}, fold ${holo.fold}, octet ${holo.octet}, VE faces ${holo.veFaces}. Every claim this paper is licensed to make is a uuidna theorem sealed \`by decide\` against the Lean 4 kernel. This package does not mint keys, does not contain \`lean/\`, and does not attach a device. The worker at [https://${QPU_HOST}](https://${QPU_HOST}) serves the constructors. Captain coins (Revolut): [\`${donate}\`](${donate}). Tests on this generation: **${result}**. Thesis complete **${proofs.complete}**.

**Keywords.** QPU; quantum processing unit; quantum computer; quantum supremacy; Qiskit; Cirq; qubit; quantum software; BindingPoint; hologram; vector equilibrium; merkaba; rosette; Lean 4; \`by decide\`; Cloudflare Workers; uuidna; Revolut; proof of concept; proof of work.

## Standing

Two-handle law: desk proposes constructors; the captain and the uuidna kernel dispose of algebra, proof, and claim. The theorems cited here were sealed on [uuidna](https://github.com/uuidna/uuidna) ([DOI ${UUIDNA_DOI}](${UUIDNA_DOI_URL})). Each key is a door at \`${THEOREM_HOST}/<key>\`. The Lean sources are at \`${LEAN_HOST}/<File>.lean\`. Recompute the ledger there with \`npm run lean\`. Recompute this worker with \`npm test\` and this paper with \`npm run readme\`.

A constructor that matches a sealed width is not a new theorem. Filling the hardware QPU lane to look like a measurement would be a fake reading. The seat stays empty so the census can be cited.

## What the QPU is

The QPU **is** a named empty seat, a five-point width, and a hologram of sealed planes. Those three facts are constructors here and theorems on uuidna.

**Seat.** \`LANES\` on uuidna is a trinity plus a notice. CPU is measured. GPU is specified postage. QPU is empty: admits nothing, routes nothing, reports no upgrade. The classical bound on a state-vector simulator is ${t('n_qubit_dimension')}: n qubits span 2ⁿ amplitudes — simulation cost, not a speedup, and not a device in this seat. A hexbit is four qubits (${t('hexbit_is_four_qubits')}: 2⁴ = ${(() => { let s = 1; for (let i = 0; i < HEXBIT_BITS; i++) s = s * 2; return s })()}; ${UUID_HEXBITS} hex × ${HEXBIT_BITS} bits = ${UUID_HEXBITS * HEXBIT_BITS}; handle ${HANDLE_HEXBITS} × ${HEXBIT_BITS} = ${HANDLE_HEXBITS * HEXBIT_BITS}). The Grover floor of the cipher and the identifier width are the same number (${t('key_floor_is_one_uuid')}).

**Width.** The host is ${points}. ${t('naming_the_binding_point_is_total')} — every reading names which point set the width. ${t('the_width_is_never_below_one')} — zero lanes is a halt, not a measurement. The five names are one stroke of the star polygon {5/2}: ${t('pentagram_single_stroke')} draws \`[0,2,4,1,3]\`.

**Hologram.** Foundation is the void of ${t('seal_ten')} (\`${SEAL_TEN.join('')}\`). Debit is trinity (${t('trinity_edit_is_three')}: 1+1+1 = ${TRINITY}). Credit is \`${HEXBIT_BITS} + ${COINS}\` licensed by ${t('payload_aligns_where_the_name_does_not')}. Fold is \`${BASE} − ${COINS}\` = ${holo.fold}, the seven rays of ${t('z7rays_seven')} and ${t('pliska_seven_rays')}. Octet is the handle, ${HANDLE_HEXBITS} hexbits. VE faces are ${t('ve_fourteen_faces')}: 8 triangles + 6 squares = ${VE_FACES}, also ${t('ve_faces_are_handle_hexbit_coins')}: ${HANDLE_HEXBITS}+${HEXBIT_BITS}+${COINS}. Debit + credit = ${TRINITY} + ${holo.credit} = ${BASE}, the vortex base. Opposite faces pair through the void; that is counted, not dispatched.

### Novelty chip

This package **claims** the novelty chip ${t('qpu_merkaba_fusion_is_the_chip')}: two counter-rotating ${RAYS}-ray rosettes fused at foundation ${chip.merkaba.fuse}, occupying the eight handle tiles as two tetrahedra (${t('merkaba_vertices_are_two_tetrahedra')}), with CPU and GPU self-balancing as BindingPoint rotors (${t('qpu_cpu_gpu_self_balance')}). \`qpuChipOf()\` returns that reading. \`GET /chip\` and \`GET /merkaba\` serve it. Claimed \`${chip.claimed}\`. Holds \`${chip.holds}\`. Hardware lane \`${chip.hardware.seat}\`.

**Two rotors.** ${t('two_seven_ray_rosettes_are_ve_faces')}: clockwise \`${chip.merkaba.clockwise.rays.join(',')}\`, counterclockwise \`${chip.merkaba.counterclockwise.rays.join(',')}\`. Both walks occupy residue 0, so they fuse at the void of ${t('seal_ten')} rather than at a third compute chip. Rays × coins = ${RAYS} × ${COINS} = ${VE_FACES} = VE faces.

**Merkaba vertices.** One tetrahedron is ${TETRA} = hexbit width. Two tetrahedra are ${TETRA} × ${COINS} = ${chip.merkaba.vertices} = handle tiles (${HANDLE_HEXBITS}). The cube's eight sign-codes split by coordinate-parity into even and odd tetrahedra of four vertices each.

**CPU / GPU self-balance.** The first two BindingPoint names are the rotors: \`${chip.balance.cpu}\` and \`${chip.balance.gpu}\`. When the two readings match, width equals both. When they do not, the smaller binds (${t('width_is_the_binding_point_0')}); raising the free rotor buys nothing (${t('buying_the_point_that_does_not_bind_buys_nothing')}). The empty QPU is the fuse centre, not a third compute chip in the pentagram.

**Multidimensional fusion.** The hologram planes, ${VE_FACES}×${VE_FACES} reflections, fractal scales, and fused serverless environment occupy the same constructors. Fusion is a reading that feeds a plane, not occupancy of silicon. ${t('n_qubit_dimension')} still bounds a classical simulator. Kind \`qpu\` never binds.

${standingTable('is')}

## What the QPU can do

The worker **can** serve the three readings as JSON, name the binding point, walk the pentagram, pair VE faces, and publish a formula-versus-peer table that must match. It cannot dispatch a QPU, open GPU, or snap lane counts.

**HTTP.** \`GET /\` discovery plus machine; \`GET /seat\` the empty seat; \`GET /width\` the five points; \`GET /hologram\` the planes; \`GET /chip\` the novelty chip; \`GET /merkaba\` the same reading; \`GET /og\` the hero Open Graph constructor; \`GET /og.svg\` the 1200×630 card; \`GET /metrics\` compare rows; \`GET /.well-known/qpu.json\` discovery. OPTIONS 204. Other methods 405. Unknown paths 404. \`http://\` and \`www.\` 301 to \`https://${QPU_HOST}\`.

**Binding.** A fan-out may run as wide as the smaller point (${t('width_is_the_binding_point_0')}). One point can only overstate (${t('one_point_can_only_overstate_0')}). Because width is a minimum, some point attains it (${t('monitoring_the_points_covers_every_crack_by_architecture')}). The point that binds is the point that, raised, widens the machine (${t('the_diagnosis_and_the_prescription_are_the_same_point')}). Raising a free point buys nothing (${t('buying_the_point_that_does_not_bind_buys_nothing')}). Five green points cover resource cracks, not wrong answers (${t('hardware_coverage_is_not_correctness_coverage')}).

**Library.** \`handleQpuFetch\` is Workers-safe (no \`node:os\`, no \`capacity()\`). \`qpuMachineOf\`, \`qpuCompareOf\`, \`qpuFacesOf\` return numbers and addresses. Operating procedures are the [user manual](${kind === 'site' ? '/manual' : 'MANUAL.md'}).

${standingTable('can')}

## What the QPU may do

**May** is licensed possibility, not a measurement in this seat.

A device **may** attach when a future run measures it. Until then the seat stays empty. RAM **may** bind when a caller passes a per-job footprint; without a footprint, width binds CPU. GPU **may** run if specified postage is met; this worker does not open that device. Cache and storage are named points, not opened devices.

A classical simulator **may** span 2ⁿ amplitudes at exponential cost (${t('n_qubit_dimension')}). That is the bound, not a chip advantage. uuidna seals a usable-column gap ${t('usable_gap_is_two_to_eighty')} (2¹²⁸ against a reported 48 logical qubits is 2⁸⁰ in the usable column). This worker does not host that address space and does not claim a physical platform.

Multiple workers **may** scale through every serverless door fused in the QPU fractal: MCP JSON-RPC, WebSockets, SSE, queues, Durable Objects, service bindings, dispatch, email, cron, Cloudflare Workflows, and every provider lane whose ops include fetch, run, or send (Lambda, Cloud Functions, Azure Functions, IBM Cloud Functions, OCI Functions, Pub/Sub, SQS, EventBridge, …). Peers are \`QPU_PEERS\`. Fan-out is \`qpu_fanout\`. The chip stays empty; width still binds CPU (${t('width_is_the_binding_point_0')}).

${standingTable('may')}

## Thesis

> QPU — concept (seat \`${proofs.concept.seat}\`, pentagram ${proofs.concept.points}, VE ${proofs.concept.veFaces} × ${proofs.concept.veFaces}, chip claimed ${proofs.concept.claimed} holds ${proofs.concept.chipHolds}, providers ${proofs.concept.providers}, bindings ${proofs.concept.bindings}, tools ${proofs.concept.tools}) ∧ work (compare ${proofs.work.compareHolds}, ${result}, debit+credit ${proofs.work.debitCredit} = ${proofs.work.base}, standing ${proofs.concept.standing}) → **complete ${proofs.complete}**.

Concept is the prototype: three constructor readings on a live Worker, fused environment, empty chip. Work is occupancy: formula-versus-peer identities, the TAP receipt of this generation, in-process edge timings, and the uuidna Lean keys this paper is licensed to cite. Complete is the conjunction. Algebra, proof, and claim stay on uuidna ([DOI ${UUIDNA_DOI}](${UUIDNA_DOI_URL})).

### Proof of concept

#### Seat

The hardware lane named \`${seat.name}\` stands \`${seat.seat}\` and admits ${seat.admits}. \`qpuSeatOf()\` returns that triple. \`GET /seat\` serves it. Filling the lane would be a fake reading; the prototype keeps the named hole so the census can be cited (${t('n_qubit_dimension')}, ${t('hardware_coverage_is_not_correctness_coverage')}).

#### Width

Width is the BindingPoint pentagram ${points} (${proofs.concept.points} names). ${t('naming_the_binding_point_is_total')}. ${t('width_is_the_binding_point_0')}. \`qpuWidthOf()\` names the points and which one binds today (\`${width.binds}\`). \`GET /width\` serves that reading.

#### Hologram

Planes are constructors, not stranded numerals: foundation ${holo.foundation}, debit ${holo.debit}, credit ${holo.credit}, pentagram ${holo.pentagram}, fold ${holo.fold}, octet ${holo.octet}, VE ${holo.veFaces}. Each of ${holo.veFaces} superpositions has ${holo.veFaces} reflections (${proofs.concept.reflections} cells). \`GET /hologram\` and \`GET /superpositions\` serve the same numbers. VitePress \`--vp-*\` binds \`--qpu-*\`.

#### Fused environment

The Worker always fuses whatever environment it can see. ${proofs.concept.providers} provider folders under \`src/bindings/\` (${providers.map((p) => p.name).join(', ')}); ${proofs.concept.bindings} binding specs, each with a driver. Auto-recognition harvests Worker env, \`process.env\`, and host ISA. Kind \`qpu\` never binds: chip \`${proofs.concept.chip}\`, fused \`${proofs.concept.fused}\`. \`GET /environment\` and \`GET /bindings\` return that census. ${proofs.concept.tools} MCP tools, including \`qpu_proofs\`, expose the same constructors. Live prototype: [https://${QPU_HOST}](https://${QPU_HOST}).

${table(
    ['Prototype surface', 'Constructor', 'Door'],
    [
      ['Seat', '`qpuSeatOf()`', '`GET /seat`'],
      ['Width', '`qpuWidthOf()`', '`GET /width`'],
      ['Hologram', '`qpuHologramOf()`', '`GET /hologram`'],
      ['Novelty chip', '`qpuChipOf()`', '`GET /chip` · `GET /merkaba`'],
      ['Superpositions', '`qpuSuperpositionsOf()`', '`GET /superpositions`'],
      ['Compare', '`qpuCompareOf()`', '`GET /metrics`'],
      ['Environment', '`qpuRecognizeOf()`', '`GET /environment`'],
      ['Bindings', '`qpuBindingsOf()`', '`GET /bindings`'],
      ['Census', '`qpuProofsOf()`', 'MCP `qpu_proofs`'],
      ['Discovery', '`qpuDiscoveryOf()`', '`GET /` · `GET /.well-known/qpu.json`'],
    ],
  )}

### Proof of work

Occupancy is measured, not asserted. A row that does not match its peer refuses this file. A failing TAP receipt refuses this file.

#### Constructor identities

Each row is a formula and a peer. They must match. debit + credit = ${BASE}; fold + coins = ${BASE}; credit − debit = ${TRINITY}; octet × hexbit = ${UUID_HEXBITS}; ve − octet = ${HEXBIT_BITS + COINS}. Compare holds **${proofs.work.compareHolds}** on ${proofs.work.compareRows} rows.

${compareTable(compare)}

#### Test receipt

Node's test runner emits TAP. This generator parses the receipt and writes this paper. This generation: **${result}**. Failures set complete to false.

#### Edge occupancy

Timings of \`handleQpuFetch\` on this host, this run. Comparable across CI vs local by path. Status 200 and a non-empty body occupy each door.

${benchBlock}

#### Ledger occupancy

${proofs.concept.standing} uuidna keys, each sealed \`by decide\`, occupy the claims in the sections above. Parent archive DOI [${UUIDNA_DOI}](${UUIDNA_DOI_URL}). ${proofs.concept.routes} HTML routes (including ${holo.veFaces} faces) occupy the sitemap. Artefact \`test-results.json\` stores the receipt, compare rows, and bench of this generation.

**Live doors (status and body on this host).**

${table(
    ['Path', 'Reading'],
    [
      ['`/`', 'discovery + machine'],
      ['`/seat`', `\`${seat.name}\` · \`${seat.seat}\``],
      ['`/width`', `${points} · pentagram ${width.pentagram}`],
      ['`/hologram`', `foundation ${holo.foundation}, debit ${holo.debit}, credit ${holo.credit}, pentagram ${holo.pentagram}, fold ${holo.fold}, octet ${holo.octet}, VE ${holo.veFaces}`],
      ['`/chip`', `claimed ${chip.claimed} · holds ${chip.holds} · fuse ${chip.merkaba.fuse}`],
      ['`/merkaba`', `${chip.merkaba.rotors} rotors · ${chip.merkaba.rays} rays · ${chip.merkaba.vertices} vertices`],
      ['`/metrics`', 'formula vs peer, every row must match'],
      ['`/bindings`', `${proofs.concept.providers} providers, fused`],
      ['`/environment`', `chip \`${proofs.concept.chip}\``],
      ['`/.well-known/qpu.json`', 'discovery'],
    ],
  )}

## Methods

Constructors in \`src/hologram.ts\` derive every hologram plane from ${TRINITY}, ${COINS}, and ${HEXBIT_BITS}:

${table(
    ['Plane', 'Constructor', 'Value', 'Door'],
    [
      ['foundation', '`SEAL_TEN[0]`', String(holo.foundation), t('seal_ten')],
      ['debit', '`TRINITY`', String(holo.debit), t('trinity_edit_is_three')],
      ['credit', '`HEXBIT_BITS + COINS`', String(holo.credit), t('payload_aligns_where_the_name_does_not')],
      ['pentagram', '`QPU_POINTS.length`', String(holo.pentagram), t('pentagram_single_stroke')],
      ['fold', '`BASE - COINS`', String(holo.fold), `${t('z7rays_seven')} · ${t('pliska_seven_rays')}`],
      ['octet', '`UUID_HEXBITS / HEXBIT_BITS`', String(holo.octet), t('hexbit_is_four_qubits')],
      ['veFaces', '`HANDLE_HEXBITS + HEXBIT_BITS + COINS`', String(holo.veFaces), t('ve_fourteen_faces')],
    ],
  )}

\`src/edge.ts\` serves JSON. \`src/metrics.ts\` builds the compare table (value column vs peer column) and an in-process edge bench via \`performance.now()\`. \`src/proofs.ts\` folds the census: concept is the prototype, work is occupancy, complete is the conjunction. Node's test runner emits TAP; this generator parses the receipt and writes this paper. Width today binds \`${width.binds}\`.

## Sealed ledger

The standing set this paper is licensed to cite. Role \`is\` / \`can\` / \`may\` is the reading in the sections above, not a new seal.

${ledgerTable()}

## What this seat is not

This worker is not a quantum processing unit in hardware, not a qubit foundry, not Qiskit or Cirq, not a claim of quantum supremacy or computational advantage on a device, not money, and not physics of a chip. \`n_qubit_dimension\` is the classical simulator bound. ${t('hardware_coverage_is_not_correctness_coverage')} — five green points are silent about a wrong answer. The empty seat is the measurement.

## Reproducibility

Node ≥ 22.

\`\`\`
git clone https://github.com/uuidna/qpu
cd qpu
npm ci
npm test
npm run readme
\`\`\`

\`npm test\` compiles TypeScript and runs \`dist/**/*.test.js\` (including \`dist/bindings/\`). \`npm run readme\` rebuilds this paper and the [user manual](${kind === 'site' ? '/manual' : 'MANUAL.md'}) from constructors plus a live TAP receipt, and writes \`test-results.json\` (receipt, compare, bench). Lean proofs are not in this tree; recompute them on uuidna:

\`\`\`
git clone https://github.com/uuidna/uuidna
cd uuidna
npm ci
npm run lean
\`\`\`

Data availability: live JSON at [https://${QPU_HOST}](https://${QPU_HOST}); source at [github.com/uuidna/qpu](https://github.com/uuidna/qpu). A GitHub release is archived on Zenodo from [\`.zenodo.json\`](.zenodo.json).

## References

1. Rouschev T. uuidna — content-addressed identity, honest by construction. First standing archive DOI [${UUIDNA_DOI}](${UUIDNA_DOI_URL}). <https://uuidna.com>
2. Captain coins (Revolut). <https://revolut.me/ceccec> · this worker <${donate}>
3. BindingPoint — width is the smallest of CPU, GPU, RAM, CACHE, STORAGE. <https://uuidna.com/publications/bindingpoint>
4. Vector equilibrium — fourteen faces. <https://uuidna.com/articles/vector-equilibrium>
5. Pentagram — the five-point stroke. <https://uuidna.com/articles/pentagram>
6. What quantum means. <https://uuidna.com/quantum>
7. QPU catalog on uuidna. <https://uuidna.com/qpu>
8. Lean 4 kernel. <https://lean-lang.org>
9. de Moura L, Ullrich S. The Lean 4 theorem prover and programming language. CADE 2021.
10. Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International. <https://creativecommons.org/licenses/by-nc-nd/4.0/>
11. This package. <https://github.com/uuidna/qpu> · worker <https://${QPU_HOST}> · [user manual](${kind === 'site' ? '/manual' : 'MANUAL.md'}) · [CITATION.cff](${kind === 'site' ? '/author' : 'CITATION.cff'})

## Licence and coins

Licence: CC BY-NC-ND 4.0 · © Tsvetan Rouschev — the same licence as [\`@uuidna/uuidna\`](https://github.com/uuidna/uuidna). Full text [${kind === 'site' ? 'CC BY-NC-ND 4.0' : 'LICENSE'}](${kind === 'site' ? 'https://creativecommons.org/licenses/by-nc-nd/4.0/' : 'LICENSE'}).

Captain coins: [\`${donate}\`](${donate}).
`
}

export function manualOf(
  receipt: TestReceipt,
  compare: readonly CompareRow[] = qpuCompareOf(),
  kind: 'repo' | 'site' = 'repo',
): string {
  const pkg = pkgOf()
  const seat = qpuSeatOf()
  const width = qpuWidthOf()
  const holo = qpuHologramOf()
  const points = QPU_POINTS.join(' ')
  const donate = donateUrl(`https://${QPU_HOST}`)
  const result = resultLine(receipt)

  return `# User manual — \`${pkg.name}\`

Software user documentation for the QPU worker (ISO/IEC 26514 identification + operating procedures). The research paper is [${kind === 'site' ? '/paper' : 'README.md'}](${kind === 'site' ? '/paper' : 'README.md'}). Version **${pkg.version}**. Live **[https://${QPU_HOST}](https://${QPU_HOST})**. VitePress CSS and the QPU constructors share one hologram (\`--qpu-*\` binds \`--vp-*\`). Nav, sidebar, and search are computed upon request.

| Field | Value |
| --- | --- |
| Product | \`${pkg.name}\` — uuidna-qpu worker |
| Audience | operators, integrators, citers of the JSON readings |
| Host | \`${QPU_HOST}\` |
| Node | ≥ 22 |
| Licence | CC BY-NC-ND 4.0 ([${kind === 'site' ? 'CC BY-NC-ND 4.0' : 'LICENSE'}](${kind === 'site' ? 'https://creativecommons.org/licenses/by-nc-nd/4.0/' : 'LICENSE'})) |
| Cite | [${kind === 'site' ? 'Author' : 'CITATION.cff'}](${kind === 'site' ? '/author' : 'CITATION.cff'}) |
| Tests this build | ${result} |

## 1. What you get

Three JSON readings of one machine. No HTML, no MCP, no assets, no \`node:os\`.

| Reading | Constructor | HTTP |
| --- | --- | --- |
| Seat | \`qpuSeatOf()\` → \`${seat.name}\` · \`${seat.seat}\` · admits ${seat.admits} | \`GET /seat\` |
| Width | \`qpuWidthOf()\` → ${points} · pentagram ${width.pentagram} · binds \`${width.binds}\` | \`GET /width\` |
| Hologram | \`qpuHologramOf()\` → foundation ${holo.foundation} · debit ${holo.debit} · credit ${holo.credit} · pentagram ${holo.pentagram} · fold ${holo.fold} · octet ${holo.octet} · VE ${holo.veFaces} | \`GET /hologram\` |
| Novelty chip | \`qpuChipOf()\` → claimed merkaba · ${RAYS} rays × ${COINS} rotors fused at 0 | \`GET /chip\` · \`GET /merkaba\` |

Comparable metrics: \`GET /metrics\` (\`holds: true\` when every formula matches its peer). Discovery: \`GET /\` and \`GET /.well-known/qpu.json\`.

This package does not attach a quantum device. Algebra, proof, and claim stay on uuidna ([DOI ${UUIDNA_DOI}](${UUIDNA_DOI_URL})).

## 2. Install

\`\`\`
npm install ${pkg.name}
\`\`\`

From git (this tree):

\`\`\`
git clone https://github.com/uuidna/qpu
cd qpu
npm ci
npm test
\`\`\`

\`npm ci\` runs \`prepare\` → \`tsc\`. Tests: \`node --test dist/*.test.js\`.

## 3. Operate the worker (HTTP)

Base URL: \`https://${QPU_HOST}\`. Methods: GET, OPTIONS. Bodies: \`application/json; charset=utf-8\`. CORS: \`access-control-allow-origin: *\`.

${table(
    ['Method', 'Path', 'Status', 'Body'],
    [
      ['GET', '`/`', '200', 'discovery + `machine`'],
      ['GET', '`/seat`', '200', `\`${seat.seat}\` seat`],
      ['GET', '`/width`', '200', `${points}`],
      ['GET', '`/hologram`', '200', `planes ${holo.foundation} ${holo.debit} ${holo.credit} ${holo.pentagram} ${holo.fold} ${holo.octet} ${holo.veFaces}`],
      ['GET', '`/chip`', '200', 'novelty chip · merkaba fusion'],
      ['GET', '`/merkaba`', '200', 'same reading as `/chip`'],
      ['GET', '`/og`', '200', 'hero Open Graph constructor 1200×630'],
      ['GET', '`/og.svg`', '200', 'hero Open Graph card (image/svg+xml)'],
      ['GET', '`/metrics`', '200', '`compare` + `holds`'],
      ['GET', '`/.well-known/qpu.json`', '200', 'discovery'],
      ['OPTIONS', 'any of the above', '204', 'empty'],
      ['GET', 'other path', '404', '`{ "error": "no such reading" }`'],
      ['POST/PUT/…', 'any', '405', 'GET a reading'],
    ],
  )}

Redirects: \`http://\` → \`https://\` (301); \`www.${QPU_HOST}\` → \`${QPU_HOST}\` (301).

Examples:

\`\`\`
curl -sS https://${QPU_HOST}/seat
curl -sS https://${QPU_HOST}/width
curl -sS https://${QPU_HOST}/hologram
curl -sS https://${QPU_HOST}/metrics
curl -sS https://${QPU_HOST}/.well-known/qpu.json
\`\`\`

## 4. Operate the library (TypeScript)

\`\`\`ts
import { handleQpuFetch, qpuMachineOf, qpuCompareOf, donateUrl } from '${pkg.name}'

const machine = qpuMachineOf()
const res = await handleQpuFetch(new Request('https://${QPU_HOST}/seat'))
const compare = qpuCompareOf()
const coins = donateUrl('https://${QPU_HOST}')
\`\`\`

Public constructors (numbers and addresses):

| Export | Returns |
| --- | --- |
| \`qpuSeatOf()\` | \`{ name: 'QPU', seat: 'empty', admits: 'nothing' }\` |
| \`qpuWidthOf()\` | \`{ points, pentagram: ${width.pentagram}, binds: '${width.binds}' }\` |
| \`qpuHologramOf()\` | planes listed above, plus \`seal: [${SEAL_TEN.join(', ')}]\` |
| \`qpuChipOf()\` | claimed merkaba fusion; hardware seat empty |
| \`qpuMerkabaOf()\` | two 7-ray rotors, two tetrahedra, fuse 0 |
| \`qpuFacesOf()\` | ${VE_FACES} \`{ face, opposite }\` pairs through the void |
| \`qpuMachineOf()\` | \`{ host, seat, width, hologram }\` |
| \`qpuDiscoveryOf(origin)\` | worker name, donate URL, endpoint index |
| \`handleQpuFetch(request)\` | \`Response\` — the worker |
| \`qpuCompareOf()\` | formula vs peer rows |
| \`qpuCompareHolds()\` | \`true\` when every row matches |
| \`qpuEdgeBenchOf(rounds)\` | per-path min/median/max µs |
| \`donateUrl(referrer)\` | \`https://revolut.me/ceccec?note=\` + encoded referrer |

Constants: \`TRINITY=${TRINITY}\`, \`COINS=${COINS}\`, \`HEXBIT_BITS=${HEXBIT_BITS}\`, \`BASE=${BASE}\`, \`UUID_HEXBITS=${UUID_HEXBITS}\`, \`HANDLE_HEXBITS=${HANDLE_HEXBITS}\`, \`VE_FACES=${VE_FACES}\`, \`QPU_HOST='${QPU_HOST}'\`, \`QPU_POINTS\`.

Workers entry: \`worker.js\` exports \`fetch: handleQpuFetch\`. Config: \`wrangler.toml\` \`name = "uuidna-qpu"\`. VitePress build lands in \`docs/.vitepress/dist\` and binds as \`ASSETS\`. JSON doors stay JSON unless \`Accept\` includes \`text/html\`.

## 5. Deploy

\`\`\`
npm run ship
\`\`\`

That is \`tsc\`, \`vitepress build docs\`, then \`npx wrangler deploy\`. Attach the custom host \`${QPU_HOST}\`. Do not fill the QPU seat from the deploy script.

## 6. Errors and refusals

| Symptom | Cause | What to do |
| --- | --- | --- |
| 404 \`no such reading\` | path is not a door | use \`/\` \`/seat\` \`/width\` \`/hologram\` \`/metrics\` \`/.well-known/qpu.json\` |
| 405 | method is not GET or OPTIONS | GET a reading |
| 301 | \`http:\` or \`www.\` | follow \`Location\` to https apex |
| \`holds: false\` | a compare row drifted | fail the build; constructors must match peers |
| \`donateUrl\` throws | empty referrer | pass the page handle door |
| empty seat | expected | do not invent a device |

The hardware QPU lane stays empty. Do not snap \`capacity().lanes\` to 1–9 from this package. Do not treat JSON widths as a chip.

## 7. Tests and comparable metrics

This generation: **${result}**. Thesis complete **${qpuProofsOf(receipt).complete}**. Compare holds when every formula matches its peer.

${compareTable(compare)}

Regenerate the paper and this manual after tests:

\`\`\`
npm run readme
\`\`\`

## 8. Cite, licence, coins

Cite as [${kind === 'site' ? '/author' : 'CITATION.cff'}](${kind === 'site' ? '/author' : 'CITATION.cff'}). Parent software: uuidna DOI [${UUIDNA_DOI}](${UUIDNA_DOI_URL}). Standing theorems: \`${THEOREM_HOST}/<key>\` (see the [paper](${kind === 'site' ? '/paper' : 'README.md'})).

Licence CC BY-NC-ND 4.0 — share unchanged, non-commercial, no derivatives. Captain coins: [\`${donate}\`](${donate}).
`
}

async function main(): Promise<void> {
  const { receipt, ok, out } = runTests()
  if (receipt.tests === 0) {
    console.error('gen-readme — test receipt is empty')
    console.error(out)
    process.exit(1)
  }
  const compare = qpuCompareOf()
  const bench = await qpuEdgeBenchOf(16)
  const paperFm = '---\ntitle: The QPU worker\noutline: deep\n---\n\n'
  const manualFm = '---\ntitle: User manual\noutline: deep\n---\n\n'
  writeFileSync(join(ROOT, 'README.md'), readmeOf(receipt, compare, bench, 'repo'))
  writeFileSync(join(ROOT, 'MANUAL.md'), manualOf(receipt, compare, 'repo'))
  writeFileSync(join(ROOT, 'docs/paper.md'), paperFm + readmeOf(receipt, compare, bench, 'site'))
  writeFileSync(join(ROOT, 'docs/manual.md'), manualFm + manualOf(receipt, compare, 'site'))
  writeFileSync(join(ROOT, 'docs/public/og.svg'), qpuOgSvgOf())
  writeFileSync(join(ROOT, 'test-results.json'), `${JSON.stringify({ receipt, compare, bench, proofs: qpuProofsOf(receipt) }, null, 2)}\n`)
  console.log(`✓ README.md MANUAL.md docs/paper.md docs/manual.md · tests ${receipt.pass}/${receipt.tests}${receipt.fail ? ` · fail ${receipt.fail}` : ''}`)
  if (!ok) process.exit(1)
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) void main()
