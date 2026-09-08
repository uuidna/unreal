---
title: The QPU worker
outline: deep
---

# The QPU worker: three readings of one machine

**A research-software paper.** Package [`@uuidna/qpu`](https://github.com/uuidna/qpu) v0.3.1. Live worker [https://qpu.uuidna.com](https://qpu.uuidna.com).

Tsvetan Rouschev ([ORCID 0009-0000-7312-9778](https://orcid.org/0009-0000-7312-9778)) · 7 September 2026 · correspondence `ceccec@psg.bg` · captain coins [Revolut `https://revolut.me/ceccec?note=https%3A%2F%2Fqpu.uuidna.com`](https://revolut.me/ceccec?note=https%3A%2F%2Fqpu.uuidna.com)

Companion documents required by the software-publication norm: **[user manual](/manual)** · [citation](/author) · [licence](https://creativecommons.org/licenses/by-nc-nd/4.0/) · [Zenodo metadata](https://github.com/uuidna/qpu/blob/main/.zenodo.json) · [Revolut](https://revolut.me/ceccec?note=https%3A%2F%2Fqpu.uuidna.com). Proofs live on uuidna ([DOI 10.5281/zenodo.22256708](https://doi.org/10.5281/zenodo.22256708)); this repository contains constructors, not Lean. The VitePress hologram at [https://qpu.uuidna.com](https://qpu.uuidna.com) computes nav, sidebar, and search upon request and paints 14 × 14 reflections.

## Contents

| Depth | Part | Section |
| ---: | --- | --- |
| 1 | Standing | [Standing](#standing) — desk computes; the uuidna kernel sealed |
| 1 | What it is | [What the QPU is](#what-the-qpu-is) |
| 1 | What it can | [What the QPU can do](#what-the-qpu-can-do) |
| 1 | What it may | [What the QPU may do](#what-the-qpu-may-do) |
| 1 | Methods | [Methods](#methods) |
| 1 | Results | [Results](#results) |
| 1 | Ledger | [Sealed ledger](#sealed-ledger) |
| 1 | Boundary | [What this seat is not](#what-this-seat-is-not) |
| 1 | Reproducibility | [Reproducibility](#reproducibility) |
| 1 | References | [References](#references) |

## Abstract

A quantum processing unit (QPU) in this work is three JSON readings of one classical machine, not a dispatched chip. The **seat** is named `QPU` and stands `empty`: it admits nothing. The **width** is the BindingPoint pentagram CPU, GPU, RAM, CACHE, STORAGE — a fan-out may run as wide as the smallest of those points and no wider ([`width_is_the_binding_point_0`](https://uuidna.com/theorem/width_is_the_binding_point_0)). The **hologram** is the already-sealed bit widths of uuidna, read as named planes on the first handle octet: foundation 0, debit 3, credit 6, pentagram 5, fold 7, octet 8, VE faces 14. Every claim this paper is licensed to make is a uuidna theorem sealed `by decide` against the Lean 4 kernel. This package does not mint keys, does not contain `lean/`, and does not attach a device. The worker at [https://qpu.uuidna.com](https://qpu.uuidna.com) serves the constructors. Captain coins (Revolut): [`https://revolut.me/ceccec?note=https%3A%2F%2Fqpu.uuidna.com`](https://revolut.me/ceccec?note=https%3A%2F%2Fqpu.uuidna.com). Tests on this generation: **28/28 pass in 615 ms**.

**Keywords.** QPU; quantum processing unit; qubit; quantum software; BindingPoint; hologram; vector equilibrium; Lean 4; `by decide`; Cloudflare Workers; uuidna; Revolut.

## Standing

Two-handle law: desk proposes constructors; the captain and the uuidna kernel dispose of algebra, proof, and claim. The theorems cited here were sealed on [uuidna](https://github.com/uuidna/uuidna) ([DOI 10.5281/zenodo.22256708](https://doi.org/10.5281/zenodo.22256708)). Each key is a door at `https://uuidna.com/theorem/<key>`. The Lean sources are at `https://uuidna.com/lean/<File>.lean`. Recompute the ledger there with `npm run lean`. Recompute this worker with `npm test` and this paper with `npm run readme`.

A constructor that matches a sealed width is not a new theorem. Filling the hardware QPU lane to look like a measurement would be a fake reading. The seat stays empty so the census can be cited.

## What the QPU is

The QPU **is** a named empty seat, a five-point width, and a hologram of sealed planes. Those three facts are constructors here and theorems on uuidna.

**Seat.** `LANES` on uuidna is a trinity plus a notice. CPU is measured. GPU is specified postage. QPU is empty: admits nothing, routes nothing, reports no upgrade. The classical bound on a state-vector simulator is [`n_qubit_dimension`](https://uuidna.com/theorem/n_qubit_dimension): n qubits span 2ⁿ amplitudes — simulation cost, not a speedup, and not a device in this seat. A hexbit is four qubits ([`hexbit_is_four_qubits`](https://uuidna.com/theorem/hexbit_is_four_qubits): 2⁴ = 16; 32 hex × 4 bits = 128; handle 8 × 4 = 32). The Grover floor of the cipher and the identifier width are the same number ([`key_floor_is_one_uuid`](https://uuidna.com/theorem/key_floor_is_one_uuid)).

**Width.** The host is CPU, GPU, RAM, CACHE, STORAGE. [`naming_the_binding_point_is_total`](https://uuidna.com/theorem/naming_the_binding_point_is_total) — every reading names which point set the width. [`the_width_is_never_below_one`](https://uuidna.com/theorem/the_width_is_never_below_one) — zero lanes is a halt, not a measurement. The five names are one stroke of the star polygon {5/2}: [`pentagram_single_stroke`](https://uuidna.com/theorem/pentagram_single_stroke) draws `[0,2,4,1,3]`.

**Hologram.** Foundation is the void of [`seal_ten`](https://uuidna.com/theorem/seal_ten) (`0124875369`). Debit is trinity ([`trinity_edit_is_three`](https://uuidna.com/theorem/trinity_edit_is_three): 1+1+1 = 3). Credit is `4 + 2` licensed by [`payload_aligns_where_the_name_does_not`](https://uuidna.com/theorem/payload_aligns_where_the_name_does_not). Fold is `9 − 2` = 7, the seven rays of [`z7rays_seven`](https://uuidna.com/theorem/z7rays_seven) and [`pliska_seven_rays`](https://uuidna.com/theorem/pliska_seven_rays). Octet is the handle, 8 hexbits. VE faces are [`ve_fourteen_faces`](https://uuidna.com/theorem/ve_fourteen_faces): 8 triangles + 6 squares = 14. Debit + credit = 3 + 6 = 9, the vortex base. Opposite faces pair through the void; that is counted, not dispatched.

| Claim | Key | Lean |
| --- | --- | --- |
| n qubits span 2ⁿ amplitudes — simulation cost, not a speedup and not a device in this seat | [`n_qubit_dimension`](https://uuidna.com/theorem/n_qubit_dimension) | [`Quantum.lean`](https://uuidna.com/lean/Quantum.lean) |
| a hexbit is four qubits: 2⁴ = 16; 32 hex × 4 bits = 128; handle 8 × 4 = 32 | [`hexbit_is_four_qubits`](https://uuidna.com/theorem/hexbit_is_four_qubits) | [`Alignment.lean`](https://uuidna.com/lean/Alignment.lean) |
| 32 hexbits is one uuid; Grover floor and identifier width are the same number | [`key_floor_is_one_uuid`](https://uuidna.com/theorem/key_floor_is_one_uuid) | [`Cipher.lean`](https://uuidna.com/lean/Cipher.lean) |
| seal_ten is the permutation 0124875369 of ℤ/9; foundation of the hologram is 0 | [`seal_ten`](https://uuidna.com/theorem/seal_ten) | [`Sequence.lean`](https://uuidna.com/lean/Sequence.lean) |
| trinity is 1+1+1 = 3 — debit plane of the hologram | [`trinity_edit_is_three`](https://uuidna.com/theorem/trinity_edit_is_three) | [`Report.lean`](https://uuidna.com/lean/Report.lean) |
| credit plane is HEXBIT_BITS + COINS — payload divides where the handle does not | [`payload_aligns_where_the_name_does_not`](https://uuidna.com/theorem/payload_aligns_where_the_name_does_not) | [`Hexbit.lean`](https://uuidna.com/lean/Hexbit.lean) |
| {5/2} stepping +2 mod 5 draws [0,2,4,1,3] — the five BindingPoint names in one stroke | [`pentagram_single_stroke`](https://uuidna.com/theorem/pentagram_single_stroke) | [`Pentagram.lean`](https://uuidna.com/lean/Pentagram.lean) |
| ℤ/7 has seven rays — fold plane of the hologram is BASE − coins = 7 | [`z7rays_seven`](https://uuidna.com/theorem/z7rays_seven) | [`Rosette.lean`](https://uuidna.com/lean/Rosette.lean) |
| Pliska rosette turns on seven rays; 1+…+6 = 21, digital root 3 | [`pliska_seven_rays`](https://uuidna.com/theorem/pliska_seven_rays) | [`Glagolitic.lean`](https://uuidna.com/lean/Glagolitic.lean) |
| fourteen faces: 8 triangles + 6 squares — hologram VE plane | [`ve_fourteen_faces`](https://uuidna.com/theorem/ve_fourteen_faces) | [`VectorEquilibrium.lean`](https://uuidna.com/lean/VectorEquilibrium.lean) |

## What the QPU can do

The worker **can** serve the three readings as JSON, name the binding point, walk the pentagram, pair VE faces, and publish a formula-versus-peer table that must match. It cannot dispatch a QPU, open GPU, or snap lane counts.

**HTTP.** `GET /` discovery plus machine; `GET /seat` the empty seat; `GET /width` the five points; `GET /hologram` the planes; `GET /metrics` compare rows; `GET /.well-known/qpu.json` discovery. OPTIONS 204. Other methods 405. Unknown paths 404. `http://` and `www.` 301 to `https://qpu.uuidna.com`.

**Binding.** A fan-out may run as wide as the smaller point ([`width_is_the_binding_point_0`](https://uuidna.com/theorem/width_is_the_binding_point_0)). One point can only overstate ([`one_point_can_only_overstate_0`](https://uuidna.com/theorem/one_point_can_only_overstate_0)). Because width is a minimum, some point attains it ([`monitoring_the_points_covers_every_crack_by_architecture`](https://uuidna.com/theorem/monitoring_the_points_covers_every_crack_by_architecture)). The point that binds is the point that, raised, widens the machine ([`the_diagnosis_and_the_prescription_are_the_same_point`](https://uuidna.com/theorem/the_diagnosis_and_the_prescription_are_the_same_point)). Raising a free point buys nothing ([`buying_the_point_that_does_not_bind_buys_nothing`](https://uuidna.com/theorem/buying_the_point_that_does_not_bind_buys_nothing)). Five green points cover resource cracks, not wrong answers ([`hardware_coverage_is_not_correctness_coverage`](https://uuidna.com/theorem/hardware_coverage_is_not_correctness_coverage)).

**Library.** `handleQpuFetch` is Workers-safe (no `node:os`, no `capacity()`). `qpuMachineOf`, `qpuCompareOf`, `qpuFacesOf` return numbers and addresses. Operating procedures are the [user manual](/manual).

| Claim | Key | Lean |
| --- | --- | --- |
| a fan-out may run as wide as the smaller point and no wider | [`width_is_the_binding_point_0`](https://uuidna.com/theorem/width_is_the_binding_point_0) | [`BindingPoint.lean`](https://uuidna.com/lean/BindingPoint.lean) |
| one point never reports a width too narrow — only too wide | [`one_point_can_only_overstate_0`](https://uuidna.com/theorem/one_point_can_only_overstate_0) | [`BindingPoint.lean`](https://uuidna.com/lean/BindingPoint.lean) |
| every reading names which point set the width — never a third number | [`naming_the_binding_point_is_total`](https://uuidna.com/theorem/naming_the_binding_point_is_total) | [`BindingPoint.lean`](https://uuidna.com/lean/BindingPoint.lean) |
| width is at least one lane; zero lanes is a halt, not a measurement | [`the_width_is_never_below_one`](https://uuidna.com/theorem/the_width_is_never_below_one) | [`BindingPoint.lean`](https://uuidna.com/lean/BindingPoint.lean) |
| because width is a minimum, some point attains it — cracks are named by architecture | [`monitoring_the_points_covers_every_crack_by_architecture`](https://uuidna.com/theorem/monitoring_the_points_covers_every_crack_by_architecture) | [`BindingPoint.lean`](https://uuidna.com/lean/BindingPoint.lean) |
| the binding point is the point that, raised, widens the machine | [`the_diagnosis_and_the_prescription_are_the_same_point`](https://uuidna.com/theorem/the_diagnosis_and_the_prescription_are_the_same_point) | [`BindingPoint.lean`](https://uuidna.com/lean/BindingPoint.lean) |
| raising a free point leaves the width identical | [`buying_the_point_that_does_not_bind_buys_nothing`](https://uuidna.com/theorem/buying_the_point_that_does_not_bind_buys_nothing) | [`QuantumCube.lean`](https://uuidna.com/lean/QuantumCube.lean) |
| five green points cover resource cracks, not wrong answers | [`hardware_coverage_is_not_correctness_coverage`](https://uuidna.com/theorem/hardware_coverage_is_not_correctness_coverage) | [`BindingPoint.lean`](https://uuidna.com/lean/BindingPoint.lean) |

## What the QPU may do

**May** is licensed possibility, not a measurement in this seat.

A device **may** attach when a future run measures it. Until then the seat stays empty. RAM **may** bind when a caller passes a per-job footprint; without a footprint, width binds CPU. GPU **may** run if specified postage is met; this worker does not open that device. Cache and storage are named points, not opened devices.

A classical simulator **may** span 2ⁿ amplitudes at exponential cost ([`n_qubit_dimension`](https://uuidna.com/theorem/n_qubit_dimension)). That is the bound, not a chip advantage. uuidna seals a usable-column gap [`usable_gap_is_two_to_eighty`](https://uuidna.com/theorem/usable_gap_is_two_to_eighty) (2¹²⁸ against a reported 48 logical qubits is 2⁸⁰ in the usable column). This worker does not host that address space and does not claim a physical platform.

| Claim | Key | Lean |
| --- | --- | --- |
| usable 2¹²⁸ vs reported 48 logical qubits is 2⁸⁰ in the usable column — uuidna’s sealed gap, not a chip in this worker | [`usable_gap_is_two_to_eighty`](https://uuidna.com/theorem/usable_gap_is_two_to_eighty) | [`Wave.lean`](https://uuidna.com/lean/Wave.lean) |
| a future attached device is still bounded by 2ⁿ amplitudes on the classical simulator; this seat stays empty until measured | [`n_qubit_dimension`](https://uuidna.com/theorem/n_qubit_dimension) | [`Quantum.lean`](https://uuidna.com/lean/Quantum.lean) |

## Methods

Constructors in `src/hologram.ts` derive every hologram plane from 3, 2, and 4:

| Plane | Constructor | Value | Door |
| --- | --- | --- | --- |
| foundation | `SEAL_TEN[0]` | 0 | [`seal_ten`](https://uuidna.com/theorem/seal_ten) |
| debit | `TRINITY` | 3 | [`trinity_edit_is_three`](https://uuidna.com/theorem/trinity_edit_is_three) |
| credit | `HEXBIT_BITS + COINS` | 6 | [`payload_aligns_where_the_name_does_not`](https://uuidna.com/theorem/payload_aligns_where_the_name_does_not) |
| pentagram | `QPU_POINTS.length` | 5 | [`pentagram_single_stroke`](https://uuidna.com/theorem/pentagram_single_stroke) |
| fold | `BASE - COINS` | 7 | [`z7rays_seven`](https://uuidna.com/theorem/z7rays_seven) · [`pliska_seven_rays`](https://uuidna.com/theorem/pliska_seven_rays) |
| octet | `UUID_HEXBITS / HEXBIT_BITS` | 8 | [`hexbit_is_four_qubits`](https://uuidna.com/theorem/hexbit_is_four_qubits) |
| veFaces | `HANDLE_HEXBITS + HEXBIT_BITS + COINS` | 14 | [`ve_fourteen_faces`](https://uuidna.com/theorem/ve_fourteen_faces) |

`src/edge.ts` serves JSON. `src/metrics.ts` builds the compare table (value column vs peer column) and an in-process edge bench via `performance.now()`. Node's test runner emits TAP; this generator parses the receipt and writes this paper. Width today binds `cpu`.

## Results

**Tests.** 28/28 pass in 615 ms. Failures refuse this file: `npm run readme` exits non-zero if any test fails.

**Comparable metrics.** Each row is a formula and a peer. They must match. debit + credit = 9; fold + coins = 9; credit − debit = 3; octet × hexbit = 32; ve − octet = 6.

| Name | Formula | Value | Peer | Match |
| --- | --- | --- | --- | --- |
| foundation | `0` | 0 | 0 | holds |
| debit | `TRINITY` | 3 | 3 | holds |
| credit | `HEXBIT_BITS + COINS` | 6 | 6 | holds |
| pentagram | `QPU_POINTS.length` | 5 | 5 | holds |
| fold | `BASE - COINS` | 7 | 7 | holds |
| octet | `UUID_HEXBITS / HEXBIT_BITS` | 8 | 8 | holds |
| veFaces | `HANDLE_HEXBITS + HEXBIT_BITS + COINS` | 14 | 14 | holds |
| debit+credit | `debit + credit` | 9 | 9 | holds |
| fold+coins | `fold + COINS` | 9 | 9 | holds |
| credit-debit | `credit - debit` | 3 | 3 | holds |
| octet×hexbit | `octet × HEXBIT_BITS` | 32 | 32 | holds |
| ve−octet | `veFaces − octet` | 6 | 6 | holds |
| faces | `qpuFacesOf().length` | 14 | 14 | holds |
| points | `QPU_POINTS.length` | 5 | 5 | holds |

**Edge bench.** Timings of `handleQpuFetch` on this host, this run. Comparable across CI vs local by path, not a service-level agreement.

| Path | Status | Bytes | min µs | median µs | max µs | Rounds |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 200 | 27166 | 1293 | 1605 | 54994 | 16 |
| `/seat` | 200 | 48 | 23 | 26 | 76 | 16 |
| `/width` | 200 | 76 | 23 | 25 | 35 | 16 |
| `/hologram` | 200 | 6435 | 58 | 69 | 88 | 16 |
| `/metrics` | 200 | 993 | 29 | 35 | 161 | 16 |
| `/.well-known/qpu.json` | 200 | 24845 | 1119 | 1229 | 4759 | 16 |

**Live doors.**

| Path | Reading |
| --- | --- |
| `/` | discovery + machine |
| `/seat` | `QPU` · `empty` |
| `/width` | CPU, GPU, RAM, CACHE, STORAGE · pentagram 5 |
| `/hologram` | foundation 0, debit 3, credit 6, pentagram 5, fold 7, octet 8, VE 14 |
| `/metrics` | formula vs peer, every row must match |
| `/.well-known/qpu.json` | discovery |

## Sealed ledger

The standing set this paper is licensed to cite. Role `is` / `can` / `may` is the reading in the sections above, not a new seal.

| Role | Claim | Key | Lean |
| --- | --- | --- | --- |
| is | n qubits span 2ⁿ amplitudes — simulation cost, not a speedup and not a device in this seat | [`n_qubit_dimension`](https://uuidna.com/theorem/n_qubit_dimension) | [`Quantum.lean`](https://uuidna.com/lean/Quantum.lean) |
| is | a hexbit is four qubits: 2⁴ = 16; 32 hex × 4 bits = 128; handle 8 × 4 = 32 | [`hexbit_is_four_qubits`](https://uuidna.com/theorem/hexbit_is_four_qubits) | [`Alignment.lean`](https://uuidna.com/lean/Alignment.lean) |
| is | 32 hexbits is one uuid; Grover floor and identifier width are the same number | [`key_floor_is_one_uuid`](https://uuidna.com/theorem/key_floor_is_one_uuid) | [`Cipher.lean`](https://uuidna.com/lean/Cipher.lean) |
| is | seal_ten is the permutation 0124875369 of ℤ/9; foundation of the hologram is 0 | [`seal_ten`](https://uuidna.com/theorem/seal_ten) | [`Sequence.lean`](https://uuidna.com/lean/Sequence.lean) |
| is | trinity is 1+1+1 = 3 — debit plane of the hologram | [`trinity_edit_is_three`](https://uuidna.com/theorem/trinity_edit_is_three) | [`Report.lean`](https://uuidna.com/lean/Report.lean) |
| is | credit plane is HEXBIT_BITS + COINS — payload divides where the handle does not | [`payload_aligns_where_the_name_does_not`](https://uuidna.com/theorem/payload_aligns_where_the_name_does_not) | [`Hexbit.lean`](https://uuidna.com/lean/Hexbit.lean) |
| is | {5/2} stepping +2 mod 5 draws [0,2,4,1,3] — the five BindingPoint names in one stroke | [`pentagram_single_stroke`](https://uuidna.com/theorem/pentagram_single_stroke) | [`Pentagram.lean`](https://uuidna.com/lean/Pentagram.lean) |
| is | ℤ/7 has seven rays — fold plane of the hologram is BASE − coins = 7 | [`z7rays_seven`](https://uuidna.com/theorem/z7rays_seven) | [`Rosette.lean`](https://uuidna.com/lean/Rosette.lean) |
| is | Pliska rosette turns on seven rays; 1+…+6 = 21, digital root 3 | [`pliska_seven_rays`](https://uuidna.com/theorem/pliska_seven_rays) | [`Glagolitic.lean`](https://uuidna.com/lean/Glagolitic.lean) |
| is | fourteen faces: 8 triangles + 6 squares — hologram VE plane | [`ve_fourteen_faces`](https://uuidna.com/theorem/ve_fourteen_faces) | [`VectorEquilibrium.lean`](https://uuidna.com/lean/VectorEquilibrium.lean) |
| can | a fan-out may run as wide as the smaller point and no wider | [`width_is_the_binding_point_0`](https://uuidna.com/theorem/width_is_the_binding_point_0) | [`BindingPoint.lean`](https://uuidna.com/lean/BindingPoint.lean) |
| can | one point never reports a width too narrow — only too wide | [`one_point_can_only_overstate_0`](https://uuidna.com/theorem/one_point_can_only_overstate_0) | [`BindingPoint.lean`](https://uuidna.com/lean/BindingPoint.lean) |
| can | every reading names which point set the width — never a third number | [`naming_the_binding_point_is_total`](https://uuidna.com/theorem/naming_the_binding_point_is_total) | [`BindingPoint.lean`](https://uuidna.com/lean/BindingPoint.lean) |
| can | width is at least one lane; zero lanes is a halt, not a measurement | [`the_width_is_never_below_one`](https://uuidna.com/theorem/the_width_is_never_below_one) | [`BindingPoint.lean`](https://uuidna.com/lean/BindingPoint.lean) |
| can | because width is a minimum, some point attains it — cracks are named by architecture | [`monitoring_the_points_covers_every_crack_by_architecture`](https://uuidna.com/theorem/monitoring_the_points_covers_every_crack_by_architecture) | [`BindingPoint.lean`](https://uuidna.com/lean/BindingPoint.lean) |
| can | the binding point is the point that, raised, widens the machine | [`the_diagnosis_and_the_prescription_are_the_same_point`](https://uuidna.com/theorem/the_diagnosis_and_the_prescription_are_the_same_point) | [`BindingPoint.lean`](https://uuidna.com/lean/BindingPoint.lean) |
| can | raising a free point leaves the width identical | [`buying_the_point_that_does_not_bind_buys_nothing`](https://uuidna.com/theorem/buying_the_point_that_does_not_bind_buys_nothing) | [`QuantumCube.lean`](https://uuidna.com/lean/QuantumCube.lean) |
| can | five green points cover resource cracks, not wrong answers | [`hardware_coverage_is_not_correctness_coverage`](https://uuidna.com/theorem/hardware_coverage_is_not_correctness_coverage) | [`BindingPoint.lean`](https://uuidna.com/lean/BindingPoint.lean) |
| may | usable 2¹²⁸ vs reported 48 logical qubits is 2⁸⁰ in the usable column — uuidna’s sealed gap, not a chip in this worker | [`usable_gap_is_two_to_eighty`](https://uuidna.com/theorem/usable_gap_is_two_to_eighty) | [`Wave.lean`](https://uuidna.com/lean/Wave.lean) |
| may | a future attached device is still bounded by 2ⁿ amplitudes on the classical simulator; this seat stays empty until measured | [`n_qubit_dimension`](https://uuidna.com/theorem/n_qubit_dimension) | [`Quantum.lean`](https://uuidna.com/lean/Quantum.lean) |

## What this seat is not

This worker is not a quantum processing unit in hardware, not a qubit foundry, not Qiskit or Cirq, not a claim of quantum supremacy or computational advantage on a device, not money, and not physics of a chip. `n_qubit_dimension` is the classical simulator bound. [`hardware_coverage_is_not_correctness_coverage`](https://uuidna.com/theorem/hardware_coverage_is_not_correctness_coverage) — five green points are silent about a wrong answer. The empty seat is the measurement.

## Reproducibility

Node ≥ 22.

```
git clone https://github.com/uuidna/qpu
cd qpu
npm ci
npm test
npm run readme
```

`npm test` compiles TypeScript and runs `dist/*.test.js`. `npm run readme` rebuilds this paper and the [user manual](/manual) from constructors plus a live TAP receipt. Lean proofs are not in this tree; recompute them on uuidna:

```
git clone https://github.com/uuidna/uuidna
cd uuidna
npm ci
npm run lean
```

Data availability: live JSON at [https://qpu.uuidna.com](https://qpu.uuidna.com); source at [github.com/uuidna/qpu](https://github.com/uuidna/qpu). A GitHub release is archived on Zenodo from [`.zenodo.json`](.zenodo.json).

## References

1. Rouschev T. uuidna — content-addressed identity, honest by construction. First standing archive DOI [10.5281/zenodo.22256708](https://doi.org/10.5281/zenodo.22256708). <https://uuidna.com>
2. Captain coins (Revolut). <https://revolut.me/ceccec> · this worker <https://revolut.me/ceccec?note=https%3A%2F%2Fqpu.uuidna.com>
3. BindingPoint — width is the smallest of CPU, GPU, RAM, CACHE, STORAGE. <https://uuidna.com/publications/bindingpoint>
4. Vector equilibrium — fourteen faces. <https://uuidna.com/articles/vector-equilibrium>
5. Pentagram — the five-point stroke. <https://uuidna.com/articles/pentagram>
6. What quantum means. <https://uuidna.com/quantum>
7. QPU catalog on uuidna. <https://uuidna.com/qpu>
8. Lean 4 kernel. <https://lean-lang.org>
9. de Moura L, Ullrich S. The Lean 4 theorem prover and programming language. CADE 2021.
10. Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International. <https://creativecommons.org/licenses/by-nc-nd/4.0/>
11. This package. <https://github.com/uuidna/qpu> · worker <https://qpu.uuidna.com> · [user manual](/manual) · [CITATION.cff](/author)

## Licence and coins

Licence: CC BY-NC-ND 4.0 · © Tsvetan Rouschev — the same licence as [`@uuidna/uuidna`](https://github.com/uuidna/uuidna). Full text [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/).

Captain coins: [`https://revolut.me/ceccec?note=https%3A%2F%2Fqpu.uuidna.com`](https://revolut.me/ceccec?note=https%3A%2F%2Fqpu.uuidna.com).
