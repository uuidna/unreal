# Unreal QPU Engine

Package [`@uuidna/unreal`](https://github.com/uuidna/unreal) v0.3.1. Live worker [https://unreal.uuidna.com](https://unreal.uuidna.com).

JSON readings occupy Unreal Engine faces on inner QPU constructors: an empty QPU seat, BindingPoint width (CPU, GPU, RAM, CACHE, STORAGE), and hologram planes (foundation 0, debit 3, credit 6, pentagram 5, fold 7, octet 8, VE 14). Runtime depends on `@uuidna/qpu`. This package does not attach a quantum device. Proofs live on uuidna (Rouschev, 2026; DOI [10.5281/zenodo.22256708](https://doi.org/10.5281/zenodo.22256708)).

Tsvetan Rouschev ([ORCID 0009-0000-7312-9778](https://orcid.org/0009-0000-7312-9778)). Licence [CC BY-NC-ND 4.0](LICENSE). Operating procedures: [MANUAL.md](MANUAL.md).

## Install

```
npm install @uuidna/unreal
```

## Use

Base URL `https://unreal.uuidna.com`. GET returns JSON. Site doors are VitePress `themeConfig.nav` from `qpuViteDoorsOf()`.

| Path | Reading |
| --- | --- |
| [`/seat`](https://unreal.uuidna.com/seat) | Seat · empty |
| [`/width`](https://unreal.uuidna.com/width) | Width · CPU GPU RAM CACHE STORAGE |
| [`/hologram`](https://unreal.uuidna.com/hologram) | Hologram · 14 faces · 768 combinations |
| [`/chip`](https://unreal.uuidna.com/chip) | QPU novelty chip |
| [`/merkaba`](https://unreal.uuidna.com/merkaba) | QPU merkaba |
| [`/metrics`](https://unreal.uuidna.com/metrics) | QPU metrics |
| [`/speed`](https://unreal.uuidna.com/speed) | QPU speed |
| [`/gateways`](https://unreal.uuidna.com/gateways) | QPU gateways |
| [`/fractal`](https://unreal.uuidna.com/fractal) | QPU fractal |
| [`/scale`](https://unreal.uuidna.com/scale) | QPU scale |
| [`/experience`](https://unreal.uuidna.com/experience) | QPU experience |
| [`/live`](https://unreal.uuidna.com/live) | QPU live |
| [`/og`](https://unreal.uuidna.com/og) | QPU hero |
| [`/widgets`](https://unreal.uuidna.com/widgets) | widgets |
| [`/bindings`](https://unreal.uuidna.com/bindings) | QPU bindings |
| [`/environment`](https://unreal.uuidna.com/environment) | QPU environment |
| [`/events`](https://unreal.uuidna.com/events) | QPU events |
| [`/boot`](https://unreal.uuidna.com/boot) | QPU boot |
| [`/standing`](https://unreal.uuidna.com/standing) | QPU standing |
| [`/theorems`](https://unreal.uuidna.com/theorems) | occupies Lean theorems |
| [`/cern`](https://unreal.uuidna.com/cern) | occupies Lean CERN |
| [`/axioms`](https://unreal.uuidna.com/axioms) | occupies Lean axioms |
| [`/solutions`](https://unreal.uuidna.com/solutions) | Uuidna solutions |
| [`/models`](https://unreal.uuidna.com/models) | Uuidna models |
| [`/codec`](https://unreal.uuidna.com/codec) | codec |
| [`/intruders`](https://unreal.uuidna.com/intruders) | intruders |
| [`/translator`](https://unreal.uuidna.com/translator) | translator |
| [`/engine`](https://unreal.uuidna.com/engine) | Engine occupancy |
| [`/worlds`](https://unreal.uuidna.com/worlds) | worlds |
| [`/scan`](https://unreal.uuidna.com/scan) | RealityScan occupancy |
| [`/trading`](https://unreal.uuidna.com/trading) | Trading |
| [`/hardware`](https://unreal.uuidna.com/hardware) | Hardware |
| [`/face/0`](https://unreal.uuidna.com/face/0) | 0↔0 |
| [`/face/1`](https://unreal.uuidna.com/face/1) | 1↔9 |
| [`/face/2`](https://unreal.uuidna.com/face/2) | 2↔8 |
| [`/face/3`](https://unreal.uuidna.com/face/3) | 3↔7 |
| [`/face/4`](https://unreal.uuidna.com/face/4) | 4↔6 |
| [`/face/5`](https://unreal.uuidna.com/face/5) | 5↔5 |
| [`/face/6`](https://unreal.uuidna.com/face/6) | 6↔4 |
| [`/face/7`](https://unreal.uuidna.com/face/7) | 7↔3 |
| [`/face/8`](https://unreal.uuidna.com/face/8) | 8↔2 |
| [`/face/9`](https://unreal.uuidna.com/face/9) | 9↔0 |
| [`/face/10`](https://unreal.uuidna.com/face/10) | 10↔9 |
| [`/face/11`](https://unreal.uuidna.com/face/11) | 11↔8 |
| [`/face/12`](https://unreal.uuidna.com/face/12) | 12↔7 |
| [`/face/13`](https://unreal.uuidna.com/face/13) | 13↔6 |
| [`/paper`](https://unreal.uuidna.com/paper) | Overview |
| [`/manual`](https://unreal.uuidna.com/manual) | User manual |
| [`/author`](https://unreal.uuidna.com/author) | Cite |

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
| 0 | `qpuHandleMaskOf(0)` | 0 | [`/gateways`](https://unreal.uuidna.com/gateways) |
| 1 | `qpuHandleMaskOf(1)` | 2147483648 | [`/gateways`](https://unreal.uuidna.com/gateways) |
| 4 | `qpuHandleMaskOf(4)` | 4026531840 | [`/gateways`](https://unreal.uuidna.com/gateways) |
| 8 | `qpuHandleMaskOf(8)` | 4278190080 | [`/gateways`](https://unreal.uuidna.com/gateways) |
| 14 | `qpuHandleMaskOf(14)` | 4294705152 | [`/gateways`](https://unreal.uuidna.com/gateways) |
| 32 | `qpuHandleMaskOf(32)` | 4294967295 | [`/gateways`](https://unreal.uuidna.com/gateways) |

| Face | Neighbour | Capacity | Door |
| --- | --- | --- | --- |
| 0 | 0 | 4294967296 | [`/face/0`](https://unreal.uuidna.com/face/0) |
| 1 | 9 | 4294967296 | [`/face/1`](https://unreal.uuidna.com/face/1) |
| 2 | 8 | 4294967296 | [`/face/2`](https://unreal.uuidna.com/face/2) |
| 3 | 7 | 4294967296 | [`/face/3`](https://unreal.uuidna.com/face/3) |
| 4 | 6 | 4294967296 | [`/face/4`](https://unreal.uuidna.com/face/4) |
| 5 | 5 | 4294967296 | [`/face/5`](https://unreal.uuidna.com/face/5) |
| 6 | 4 | 4294967296 | [`/face/6`](https://unreal.uuidna.com/face/6) |
| 7 | 3 | 4294967296 | [`/face/7`](https://unreal.uuidna.com/face/7) |
| 8 | 2 | 4294967296 | [`/face/8`](https://unreal.uuidna.com/face/8) |
| 9 | 0 | 4294967296 | [`/face/9`](https://unreal.uuidna.com/face/9) |
| 10 | 9 | 4294967296 | [`/face/10`](https://unreal.uuidna.com/face/10) |
| 11 | 8 | 4294967296 | [`/face/11`](https://unreal.uuidna.com/face/11) |
| 12 | 7 | 4294967296 | [`/face/12`](https://unreal.uuidna.com/face/12) |
| 13 | 6 | 4294967296 | [`/face/13`](https://unreal.uuidna.com/face/13) |

Gateway total 14 × 4294967296 = 60129542144. Amplitudes [`2^14`](https://unreal.uuidna.com/metrics). Address [`2^128`](https://unreal.uuidna.com/speed).

| Rung | n | 2^n | Door |
| --- | --- | --- | --- |
| hexbit 2^n | 4 | 16 | [`/speed`](https://unreal.uuidna.com/speed) |
| handle 2^n | 8 | 256 | [`/speed`](https://unreal.uuidna.com/speed) |
| handle mask 2^n | 32 | 4294967296 | [`/speed`](https://unreal.uuidna.com/speed) |
| neighbours 2^n | 14 | 16384 | [`/speed`](https://unreal.uuidna.com/speed) |
| verify 2^10 | 10 | 1024 | [`/speed`](https://unreal.uuidna.com/speed) |
| message 2^16 | 16 | 65536 | [`/speed`](https://unreal.uuidna.com/speed) |
| verify 2^20 | 20 | 1048576 | [`/speed`](https://unreal.uuidna.com/speed) |
| logical 2^48 | 48 | 281474976710656 | [`/speed`](https://unreal.uuidna.com/speed) |
| address 2^128 | 128 | 3.402823669209385e+38 | [`/speed`](https://unreal.uuidna.com/speed) |
| Grover 2^n × 2^n | 8 | 256 | [`/speed`](https://unreal.uuidna.com/speed) |
| hologram | 14 | 16384 | [`/speed`](https://unreal.uuidna.com/speed) |
| superpositions | 14 | 16384 | [`/speed`](https://unreal.uuidna.com/speed) |
| compare | 30 | 30 | [`/speed`](https://unreal.uuidna.com/speed) |
| address bits | 128 | 128 | [`/speed`](https://unreal.uuidna.com/speed) |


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

`npm test` compiles TypeScript and runs `dist/**/*.test.js`. `npm run readme` rebuilds this file, the [user manual](MANUAL.md), and [CITATION.cff](CITATION.cff).

## Citation

Cite the software in APA 7th (author–date). GitHub Cite this repository reads [CITATION.cff](CITATION.cff).

> Rouschev, T. (2026). Unreal QPU Engine (Version 0.3.1) [Computer software]. https://unreal.uuidna.com

Parent software:

> Rouschev, T. (2026). uuidna — content-addressed identity, honest by construction [Computer software]. https://doi.org/10.5281/zenodo.22256708

## References

Rouschev, T. (2026). Unreal QPU Engine (Version 0.3.1) [Computer software]. https://unreal.uuidna.com

Rouschev, T. (2026). uuidna — content-addressed identity, honest by construction [Computer software]. https://doi.org/10.5281/zenodo.22256708

de Moura, L., & Ullrich, S. (2021). The Lean 4 theorem prover and programming language. In *Automated Deduction – CADE 28*.

## Licence

CC BY-NC-ND 4.0 · © Tsvetan Rouschev. Full text [LICENSE](LICENSE).

## Donate or partner

Donations, and partnerships that apply for grants together with us, go through psg.bg: [psg.bg/grants](https://psg.bg/grants) holds the partnership application. The author can also be supported directly through the links in [.github/FUNDING.yml](.github/FUNDING.yml).
