---
title: Unreal QPU Engine
outline: deep
---

# Unreal QPU Engine

Package [`@uuidna/unreal`](https://github.com/uuidna/unreal) v0.3.1. Live worker [https://unreal.uuidna.com](https://unreal.uuidna.com).

JSON readings occupy Unreal Engine faces on inner QPU constructors: an empty QPU seat, BindingPoint width (CPU, GPU, RAM, CACHE, STORAGE), and hologram planes (foundation 0, debit 3, credit 6, pentagram 5, fold 7, octet 8, VE 14). Runtime depends on `@uuidna/qpu`. This package does not attach a quantum device. Proofs live on uuidna (Rouschev, 2026; DOI [10.5281/zenodo.22256708](https://doi.org/10.5281/zenodo.22256708)).

Tsvetan Rouschev ([ORCID 0009-0000-7312-9778](https://orcid.org/0009-0000-7312-9778)). Licence [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). Operating procedures: [user manual](/manual).

## Install

```
npm install @uuidna/unreal
```

## Use

Base URL `https://unreal.uuidna.com`. GET returns JSON. Site doors are VitePress `themeConfig.nav` from `qpuViteDoorsOf()`.

| Path | Reading |
| --- | --- |
| [`/seat`](/seat) | Seat · empty |
| [`/width`](/width) | Width · CPU GPU RAM CACHE STORAGE |
| [`/hologram`](/hologram) | Hologram · 14 faces · 768 combinations |
| [`/chip`](/chip) | QPU novelty chip |
| [`/merkaba`](/merkaba) | QPU merkaba |
| [`/metrics`](/metrics) | QPU metrics |
| [`/speed`](/speed) | QPU speed |
| [`/gateways`](/gateways) | QPU gateways |
| [`/fractal`](/fractal) | QPU fractal |
| [`/scale`](/scale) | QPU scale |
| [`/experience`](/experience) | QPU experience |
| [`/live`](/live) | QPU live |
| [`/og`](/og) | QPU hero |
| [`/widgets`](/widgets) | widgets |
| [`/bindings`](/bindings) | QPU bindings |
| [`/environment`](/environment) | QPU environment |
| [`/events`](/events) | QPU events |
| [`/boot`](/boot) | QPU boot |
| [`/standing`](/standing) | QPU standing |
| [`/theorems`](/theorems) | occupies Lean theorems |
| [`/cern`](/cern) | occupies Lean CERN |
| [`/axioms`](/axioms) | occupies Lean axioms |
| [`/solutions`](/solutions) | Uuidna solutions |
| [`/models`](/models) | Uuidna models |
| [`/codec`](/codec) | codec |
| [`/intruders`](/intruders) | intruders |
| [`/translator`](/translator) | translator |
| [`/engine`](/engine) | Engine occupancy |
| [`/worlds`](/worlds) | worlds |
| [`/scan`](/scan) | RealityScan occupancy |
| [`/trading`](/trading) | Trading |
| [`/hardware`](/hardware) | Hardware |
| [`/face/0`](/face/0) | 0↔0 |
| [`/face/1`](/face/1) | 1↔9 |
| [`/face/2`](/face/2) | 2↔8 |
| [`/face/3`](/face/3) | 3↔7 |
| [`/face/4`](/face/4) | 4↔6 |
| [`/face/5`](/face/5) | 5↔5 |
| [`/face/6`](/face/6) | 6↔4 |
| [`/face/7`](/face/7) | 7↔3 |
| [`/face/8`](/face/8) | 8↔2 |
| [`/face/9`](/face/9) | 9↔0 |
| [`/face/10`](/face/10) | 10↔9 |
| [`/face/11`](/face/11) | 11↔8 |
| [`/face/12`](/face/12) | 12↔7 |
| [`/face/13`](/face/13) | 13↔6 |
| [`/paper`](/paper) | Overview |
| [`/manual`](/manual) | User manual |
| [`/author`](/author) | Cite |

```
curl -sS https://unreal.uuidna.com/seat
curl -sS https://unreal.uuidna.com/width
curl -sS https://unreal.uuidna.com/hologram
curl -sS https://unreal.uuidna.com/gateways
curl -sS https://unreal.uuidna.com/face/0
```

```ts
import { HANDLE_BITS, handleQpuFetch, qpuCompareOf, qpuGatewaysOf, qpuHandleMaskOf, qpuMachineOf } from '@uuidna/unreal'

const machine = qpuMachineOf()
const res = await handleQpuFetch(new Request('https://unreal.uuidna.com/gateways'))
const compare = qpuCompareOf()
const mask = qpuHandleMaskOf(HANDLE_BITS)
const gateways = qpuGatewaysOf()
```

`handleQpuFetch` is Workers-safe (no `node:os`). Compare rows must match.

## Unlock capacity

Fourteen neighbours are capacity gateways. Every handle bit `0..32` is a usable mask. `qpuHandleMaskOf(bits)` outside that range refuses. Licensed `2^n` via `qpuTwoNOf`.

| Bits | Mask | Value | Door |
| --- | --- | --- | --- |
| 0 | `qpuHandleMaskOf(0)` | 0 | [`/gateways`](/gateways) |
| 1 | `qpuHandleMaskOf(1)` | 2147483648 | [`/gateways`](/gateways) |
| 4 | `qpuHandleMaskOf(4)` | 4026531840 | [`/gateways`](/gateways) |
| 8 | `qpuHandleMaskOf(8)` | 4278190080 | [`/gateways`](/gateways) |
| 14 | `qpuHandleMaskOf(14)` | 4294705152 | [`/gateways`](/gateways) |
| 32 | `qpuHandleMaskOf(32)` | 4294967295 | [`/gateways`](/gateways) |

| Face | Neighbour | Capacity | Door |
| --- | --- | --- | --- |
| 0 | 0 | 4294967296 | [`/face/0`](/face/0) |
| 1 | 9 | 4294967296 | [`/face/1`](/face/1) |
| 2 | 8 | 4294967296 | [`/face/2`](/face/2) |
| 3 | 7 | 4294967296 | [`/face/3`](/face/3) |
| 4 | 6 | 4294967296 | [`/face/4`](/face/4) |
| 5 | 5 | 4294967296 | [`/face/5`](/face/5) |
| 6 | 4 | 4294967296 | [`/face/6`](/face/6) |
| 7 | 3 | 4294967296 | [`/face/7`](/face/7) |
| 8 | 2 | 4294967296 | [`/face/8`](/face/8) |
| 9 | 0 | 4294967296 | [`/face/9`](/face/9) |
| 10 | 9 | 4294967296 | [`/face/10`](/face/10) |
| 11 | 8 | 4294967296 | [`/face/11`](/face/11) |
| 12 | 7 | 4294967296 | [`/face/12`](/face/12) |
| 13 | 6 | 4294967296 | [`/face/13`](/face/13) |

Gateway total 14 × 4294967296 = 60129542144. Amplitudes [`2^14`](/metrics). Address [`2^128`](/speed).

| Rung | n | 2^n | Door |
| --- | --- | --- | --- |
| hexbit 2^n | 4 | 16 | [`/speed`](/speed) |
| handle 2^n | 8 | 256 | [`/speed`](/speed) |
| handle mask 2^n | 32 | 4294967296 | [`/speed`](/speed) |
| neighbours 2^n | 14 | 16384 | [`/speed`](/speed) |
| verify 2^10 | 10 | 1024 | [`/speed`](/speed) |
| message 2^16 | 16 | 65536 | [`/speed`](/speed) |
| verify 2^20 | 20 | 1048576 | [`/speed`](/speed) |
| logical 2^48 | 48 | 281474976710656 | [`/speed`](/speed) |
| address 2^128 | 128 | 3.402823669209385e+38 | [`/speed`](/speed) |
| Grover 2^n × 2^n | 8 | 256 | [`/speed`](/speed) |
| hologram | 14 | 16384 | [`/speed`](/speed) |
| superpositions | 14 | 16384 | [`/speed`](/speed) |
| compare | 30 | 30 | [`/speed`](/speed) |
| address bits | 128 | 128 | [`/speed`](/speed) |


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
| rays×coins | `(BASE - COINS) × COINS` | 14 | 14 | holds |
| merkaba | `HEXBIT_BITS × COINS` | 8 | 8 | holds |
| faces | `qpuFacesOf().length` | 14 | 14 | holds |
| points | `QPU_POINTS.length` | 5 | 5 | holds |
| addressBytes | `ADDRESS_BITS / 8` | 16 | 16 | holds |
| messageTokens | `(ADDRESS_BITS / 8) / HEXBIT_BITS` | 4 | 4 | holds |
| payloadless | `VE_FACES × address / address` | 14 | 14 | holds |
| neighbours | `VE_FACES` | 14 | 14 | holds |
| handleBits | `HANDLE_HEXBITS × HEXBIT_BITS` | 32 | 32 | holds |
| handleMasks | `HANDLE_BITS + 1` | 33 | 33 | holds |
| amplitudes | `qpuTwoNOf(VE_FACES)` | 16384 | 16384 | holds |
| handleSpan | `qpuTwoNOf(HANDLE_BITS)` | 4294967296 | 4294967296 | holds |
| addressSpan | `qpuTwoNOf(ADDRESS_BITS)` | 3.402823669209385e+38 | 3.402823669209385e+38 | holds |
| gatewayCapacity | `VE_FACES × qpuTwoNOf(HANDLE_BITS)` | 60129542144 | 60129542144 | holds |
| morph | `qpuMorphOf(0).t` | 0 | 0 | holds |
| hexbitPage | `HEXBIT_PAGE.length` | 16 | 16 | holds |
| fetches | `when never` | 0 | 0 | holds |
| verify | `magnitudes.beats` | 1024 | 1024 | holds |

Tests this generation: **106/106 pass in 2371 ms**.

## Develop

Node ≥ 22.

```
git clone https://github.com/uuidna/unreal
cd unreal
npm ci
npm test
```

`npm test` compiles TypeScript and runs `dist/**/*.test.js`. `npm run readme` rebuilds this file, the [user manual](/manual), and [CITATION.cff](/author).

## Citation

Cite the software in APA 7th (author–date). GitHub Cite this repository reads [/author](/author).

> Rouschev, T. (2026). Unreal QPU Engine (Version 0.3.1) [Computer software]. https://unreal.uuidna.com

Parent software:

> Rouschev, T. (2026). uuidna — content-addressed identity, honest by construction [Computer software]. https://doi.org/10.5281/zenodo.22256708

## References

Rouschev, T. (2026). Unreal QPU Engine (Version 0.3.1) [Computer software]. https://unreal.uuidna.com

Rouschev, T. (2026). uuidna — content-addressed identity, honest by construction [Computer software]. https://doi.org/10.5281/zenodo.22256708

de Moura, L., & Ullrich, S. (2021). The Lean 4 theorem prover and programming language. In *Automated Deduction – CADE 28*.

## Licence

CC BY-NC-ND 4.0 · © Tsvetan Rouschev. Full text [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/).
