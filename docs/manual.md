---
title: User manual
outline: deep
---

# User manual — `@uuidna/qpu`

Software user documentation for the QPU worker (ISO/IEC 26514 identification + operating procedures). The research paper is [/paper](/paper). Version **0.3.1**. Live **[https://qpu.uuidna.com](https://qpu.uuidna.com)**. VitePress CSS and the QPU constructors share one hologram (`--qpu-*` binds `--vp-*`). Nav, sidebar, and search are computed upon request.

| Field | Value |
| --- | --- |
| Product | `@uuidna/qpu` — uuidna-qpu worker |
| Audience | operators, integrators, citers of the JSON readings |
| Host | `qpu.uuidna.com` |
| Node | ≥ 22 |
| Licence | CC BY-NC-ND 4.0 ([CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)) |
| Cite | [Author](/author) |
| Tests this build | 28/28 pass in 615 ms |

## 1. What you get

Three JSON readings of one machine. No HTML, no MCP, no assets, no `node:os`.

| Reading | Constructor | HTTP |
| --- | --- | --- |
| Seat | `qpuSeatOf()` → `QPU` · `empty` · admits nothing | `GET /seat` |
| Width | `qpuWidthOf()` → CPU GPU RAM CACHE STORAGE · pentagram 5 · binds `cpu` | `GET /width` |
| Hologram | `qpuHologramOf()` → foundation 0 · debit 3 · credit 6 · pentagram 5 · fold 7 · octet 8 · VE 14 | `GET /hologram` |

Comparable metrics: `GET /metrics` (`holds: true` when every formula matches its peer). Discovery: `GET /` and `GET /.well-known/qpu.json`.

This package does not attach a quantum device. Algebra, proof, and claim stay on uuidna ([DOI 10.5281/zenodo.22256708](https://doi.org/10.5281/zenodo.22256708)).

## 2. Install

```
npm install @uuidna/qpu
```

From git (this tree):

```
git clone https://github.com/uuidna/qpu
cd qpu
npm ci
npm test
```

`npm ci` runs `prepare` → `tsc`. Tests: `node --test dist/*.test.js`.

## 3. Operate the worker (HTTP)

Base URL: `https://qpu.uuidna.com`. Methods: GET, OPTIONS. Bodies: `application/json; charset=utf-8`. CORS: `access-control-allow-origin: *`.

| Method | Path | Status | Body |
| --- | --- | --- | --- |
| GET | `/` | 200 | discovery + `machine` |
| GET | `/seat` | 200 | `empty` seat |
| GET | `/width` | 200 | CPU GPU RAM CACHE STORAGE |
| GET | `/hologram` | 200 | planes 0 3 6 5 7 8 14 |
| GET | `/metrics` | 200 | `compare` + `holds` |
| GET | `/.well-known/qpu.json` | 200 | discovery |
| OPTIONS | any of the above | 204 | empty |
| GET | other path | 404 | `{ "error": "no such reading" }` |
| POST/PUT/… | any | 405 | GET a reading |

Redirects: `http://` → `https://` (301); `www.qpu.uuidna.com` → `qpu.uuidna.com` (301).

Examples:

```
curl -sS https://qpu.uuidna.com/seat
curl -sS https://qpu.uuidna.com/width
curl -sS https://qpu.uuidna.com/hologram
curl -sS https://qpu.uuidna.com/metrics
curl -sS https://qpu.uuidna.com/.well-known/qpu.json
```

## 4. Operate the library (TypeScript)

```ts
import { handleQpuFetch, qpuMachineOf, qpuCompareOf, donateUrl } from '@uuidna/qpu'

const machine = qpuMachineOf()
const res = await handleQpuFetch(new Request('https://qpu.uuidna.com/seat'))
const compare = qpuCompareOf()
const coins = donateUrl('https://qpu.uuidna.com')
```

Public constructors (numbers and addresses):

| Export | Returns |
| --- | --- |
| `qpuSeatOf()` | `{ name: 'QPU', seat: 'empty', admits: 'nothing' }` |
| `qpuWidthOf()` | `{ points, pentagram: 5, binds: 'cpu' }` |
| `qpuHologramOf()` | planes listed above, plus `seal: [0, 1, 2, 4, 8, 7, 5, 3, 6, 9]` |
| `qpuFacesOf()` | 14 `{ face, opposite }` pairs through the void |
| `qpuMachineOf()` | `{ host, seat, width, hologram }` |
| `qpuDiscoveryOf(origin)` | worker name, donate URL, endpoint index |
| `handleQpuFetch(request)` | `Response` — the worker |
| `qpuCompareOf()` | formula vs peer rows |
| `qpuCompareHolds()` | `true` when every row matches |
| `qpuEdgeBenchOf(rounds)` | per-path min/median/max µs |
| `donateUrl(referrer)` | `https://revolut.me/ceccec?note=` + encoded referrer |

Constants: `TRINITY=3`, `COINS=2`, `HEXBIT_BITS=4`, `BASE=9`, `UUID_HEXBITS=32`, `HANDLE_HEXBITS=8`, `VE_FACES=14`, `QPU_HOST='qpu.uuidna.com'`, `QPU_POINTS`.

Workers entry: `worker.js` exports `fetch: handleQpuFetch`. Config: `wrangler.toml` `name = "uuidna-qpu"`. VitePress build lands in `docs/.vitepress/dist` and binds as `ASSETS`. JSON doors stay JSON unless `Accept` includes `text/html`.

## 5. Deploy

```
npm run ship
```

That is `tsc`, `vitepress build docs`, then `npx wrangler deploy`. Attach the custom host `qpu.uuidna.com`. Do not fill the QPU seat from the deploy script.

## 6. Errors and refusals

| Symptom | Cause | What to do |
| --- | --- | --- |
| 404 `no such reading` | path is not a door | use `/` `/seat` `/width` `/hologram` `/metrics` `/.well-known/qpu.json` |
| 405 | method is not GET or OPTIONS | GET a reading |
| 301 | `http:` or `www.` | follow `Location` to https apex |
| `holds: false` | a compare row drifted | fail the build; constructors must match peers |
| `donateUrl` throws | empty referrer | pass the page handle door |
| empty seat | expected | do not invent a device |

The hardware QPU lane stays empty. Do not snap `capacity().lanes` to 1–9 from this package. Do not treat JSON widths as a chip.

## 7. Tests and comparable metrics

This generation: **28/28 pass in 615 ms**.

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

Regenerate the paper and this manual after tests:

```
npm run readme
```

## 8. Cite, licence, coins

Cite as [/author](/author). Parent software: uuidna DOI [10.5281/zenodo.22256708](https://doi.org/10.5281/zenodo.22256708). Standing theorems: `https://uuidna.com/theorem/<key>` (see the [paper](/paper)).

Licence CC BY-NC-ND 4.0 — share unchanged, non-commercial, no derivatives. Captain coins: [`https://revolut.me/ceccec?note=https%3A%2F%2Fqpu.uuidna.com`](https://revolut.me/ceccec?note=https%3A%2F%2Fqpu.uuidna.com).
