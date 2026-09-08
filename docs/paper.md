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

Base URL `https://unreal.uuidna.com`. GET returns JSON.

| Path | Reading |
| --- | --- |
| `/` | discovery + machine |
| `/seat` | `QPU` · `empty` |
| `/width` | CPU, GPU, RAM, CACHE, STORAGE · binds `cpu` |
| `/hologram` | foundation 0 · debit 3 · credit 6 · pentagram 5 · fold 7 · octet 8 · VE 14 |
| `/metrics` | formula vs peer |
| `/.well-known/qpu.json` | discovery |

```
curl -sS https://unreal.uuidna.com/seat
curl -sS https://unreal.uuidna.com/width
curl -sS https://unreal.uuidna.com/hologram
```

```ts
import { handleQpuFetch, qpuMachineOf, qpuCompareOf } from '@uuidna/unreal'

const machine = qpuMachineOf()
const res = await handleQpuFetch(new Request('https://unreal.uuidna.com/seat'))
const compare = qpuCompareOf()
```

`handleQpuFetch` is Workers-safe (no `node:os`). Compare rows must match.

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

Tests this generation: **285/285 pass in 2996 ms**.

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
