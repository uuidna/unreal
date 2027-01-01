---
title: User manual
outline: deep
---

# User manual — `@uuidna/unreal`

Unreal QPU Engine. Version **0.3.1**. Live **[https://unreal.uuidna.com](https://unreal.uuidna.com)**. Paper: [Overview](/paper).

| Field | Value |
| --- | --- |
| Product | `@uuidna/unreal` |
| Host | `unreal.uuidna.com` |
| Node | ≥ 22 |
| Licence | CC BY-NC-ND 4.0 |
| Cite | [Author](/author) |
| Tests | 111/111 pass in 1780 ms |

## What you get

Occupancy of Unreal faces on inner QPU constructors, through `@uuidna/lean`. No hardware QPU.

| Reading | Constructor | HTTP |
| --- | --- | --- |
| Seat | `qpuSeatOf()` → `QPU` · `empty` | `GET /seat` |
| Width | `qpuWidthOf()` → CPU GPU RAM CACHE STORAGE · binds `cpu` | `GET /width` |
| Hologram | `qpuHologramOf()` → foundation 0 · debit 3 · credit 6 · pentagram 5 · fold 7 · octet 8 · VE 14 | `GET /hologram` |

Metrics: [`GET /metrics`](/metrics). Gateways: [`GET /gateways`](/gateways). Discovery: [`GET /`](/). Proofs stay on uuidna ([DOI 10.5281/zenodo.22256708](https://doi.org/10.5281/zenodo.22256708)).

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


## Install

```
npm install @uuidna/unreal
```

From git:

```
git clone https://github.com/uuidna/unreal
cd unreal
npm ci
npm test
```

## HTTP

Base URL: `https://unreal.uuidna.com`. Methods: GET, OPTIONS. Body: `application/json; charset=utf-8`.

| Method | Path | Status | Body |
| --- | --- | --- | --- |
| GET | [`/seat`](/seat) | 200 | Seat · empty |
| GET | [`/width`](/width) | 200 | Width · CPU GPU RAM CACHE STORAGE |
| GET | [`/hologram`](/hologram) | 200 | Hologram · 14 faces · 768 combinations |
| GET | [`/chip`](/chip) | 200 | QPU novelty chip |
| GET | [`/merkaba`](/merkaba) | 200 | QPU merkaba |
| GET | [`/metrics`](/metrics) | 200 | QPU metrics |
| GET | [`/speed`](/speed) | 200 | QPU speed |
| GET | [`/gateways`](/gateways) | 200 | QPU gateways |
| GET | [`/fractal`](/fractal) | 200 | QPU fractal |
| GET | [`/scale`](/scale) | 200 | QPU scale |
| GET | [`/experience`](/experience) | 200 | QPU experience |
| GET | [`/live`](/live) | 200 | QPU live |
| GET | [`/og`](/og) | 200 | QPU hero |
| GET | [`/widgets`](/widgets) | 200 | widgets |
| GET | [`/bindings`](/bindings) | 200 | QPU bindings |
| GET | [`/environment`](/environment) | 200 | QPU environment |
| GET | [`/events`](/events) | 200 | QPU events |
| GET | [`/boot`](/boot) | 200 | QPU boot |
| GET | [`/standing`](/standing) | 200 | QPU standing |
| GET | [`/theorems`](/theorems) | 200 | occupies Lean theorems |
| GET | [`/cern`](/cern) | 200 | occupies Lean CERN |
| GET | [`/axioms`](/axioms) | 200 | occupies Lean axioms |
| GET | [`/solutions`](/solutions) | 200 | Uuidna solutions |
| GET | [`/models`](/models) | 200 | Uuidna models |
| GET | [`/codec`](/codec) | 200 | codec |
| GET | [`/intruders`](/intruders) | 200 | intruders |
| GET | [`/translator`](/translator) | 200 | translator |
| GET | [`/engine`](/engine) | 200 | Engine occupancy |
| GET | [`/worlds`](/worlds) | 200 | worlds |
| GET | [`/scan`](/scan) | 200 | RealityScan occupancy |
| GET | [`/trading`](/trading) | 200 | Trading |
| GET | [`/hardware`](/hardware) | 200 | Hardware |
| GET | [`/face/0`](/face/0) | 200 | 0↔0 |
| GET | [`/face/1`](/face/1) | 200 | 1↔9 |
| GET | [`/face/2`](/face/2) | 200 | 2↔8 |
| GET | [`/face/3`](/face/3) | 200 | 3↔7 |
| GET | [`/face/4`](/face/4) | 200 | 4↔6 |
| GET | [`/face/5`](/face/5) | 200 | 5↔5 |
| GET | [`/face/6`](/face/6) | 200 | 6↔4 |
| GET | [`/face/7`](/face/7) | 200 | 7↔3 |
| GET | [`/face/8`](/face/8) | 200 | 8↔2 |
| GET | [`/face/9`](/face/9) | 200 | 9↔0 |
| GET | [`/face/10`](/face/10) | 200 | 10↔9 |
| GET | [`/face/11`](/face/11) | 200 | 11↔8 |
| GET | [`/face/12`](/face/12) | 200 | 12↔7 |
| GET | [`/face/13`](/face/13) | 200 | 13↔6 |
| GET | [`/paper`](/paper) | 200 | Overview |
| GET | [`/manual`](/manual) | 200 | User manual |
| GET | [`/author`](/author) | 200 | Cite |
| OPTIONS | any of the above | 204 | empty |
| GET | other path | 404 | `{ "error": "no such reading" }` |

```
curl -sS https://unreal.uuidna.com/seat
curl -sS https://unreal.uuidna.com/width
curl -sS https://unreal.uuidna.com/hologram
curl -sS https://unreal.uuidna.com/gateways
curl -sS https://unreal.uuidna.com/metrics
```

## Library

```ts
import { HANDLE_BITS, handleQpuFetch, qpuCompareOf, qpuGatewaysOf, qpuHandleMaskOf, qpuMachineOf } from '@uuidna/unreal'

const machine = qpuMachineOf()
const res = await handleQpuFetch(new Request('https://unreal.uuidna.com/gateways'))
const compare = qpuCompareOf()
const mask = qpuHandleMaskOf(HANDLE_BITS)
const gateways = qpuGatewaysOf()
```

| Export | Returns |
| --- | --- |
| `qpuSeatOf()` | `{ name: 'QPU', seat: 'empty', admits: 'nothing' }` |
| `qpuWidthOf()` | `{ points, pentagram: 5, binds: 'cpu' }` |
| `qpuHologramOf()` | planes, plus `seal: [0, 1, 2, 4, 8, 7, 5, 3, 6, 9]` |
| `qpuFacesOf()` | 14 face pairs |
| `qpuMachineOf()` | `{ host, seat, width, hologram }` |
| `handleQpuFetch(request)` | `Response` |
| `qpuCompareOf()` | formula vs peer rows |
| `qpuCompareHolds()` | `true` when every row matches |
| `qpuHandleMaskOf(bits)` | prefix mask; every bit `0..32` |
| `qpuGatewaysOf()` | 14 neighbour capacity gateways |
| `qpuViteDoorsOf()` | Payload UI nav site-root paths |

Workers entry: `worker.js` exports `fetch: handleQpuFetch`. Config: `wrangler.toml` `name = "uuidna-unreal"`.

## Deploy

```
npm run ship
```

That is `tsc`, `npm run docs:build` (Payload UI static site), then `npx wrangler deploy`. Do not fill the QPU seat from the deploy script.

## Errors

| Symptom | Cause | What to do |
| --- | --- | --- |
| 404 | path is not a door | use `/` `/seat` `/width` `/hologram` `/metrics` |
| 405 | method is not GET or OPTIONS | GET a reading |
| `holds: false` | a compare row drifted | fail the build |
| empty seat | expected | do not invent a device |

## Tests

This generation: **111/111 pass in 1780 ms**.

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

```
npm run readme
```

## Citation and licence

APA 7th: see [/author](/author). Parent: uuidna DOI [10.5281/zenodo.22256708](https://doi.org/10.5281/zenodo.22256708).

Licence CC BY-NC-ND 4.0. Full text [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/).
