---
title: Uuidna models
description: Uuidna intelligence versus live AI, quantum, and hardware APIs. Comparisons use only live API data. Hardware any. When never.
outline: deep
---

# Models <Badge type="warning" text="live API only" />

Software `{{ reading.software }}`. Source `{{ reading.source }}`. Invented `{{ reading.invented }}`. Holds `{{ reading.holds }}`. Seat `{{ reading.seat }}`. Hardware any.

Intelligence is formula versus peer on live occupancy APIs. Occupancy does not invent peer scores and does not fetch peer networks (`fetches {{ reading.fetches }}`).

## Intelligence · {{ reading.intelligence.holds }}

[Metrics](/metrics) holds `{{ reading.intelligence.holds }}`. Reasoning [Solutions](/solutions) involute `{{ reading.reasoning.involute }}`. Autonomy [Live](/live) binds `{{ reading.autonomy.binds }}`. Scale harmony `{{ reading.scale.harmony }}`. Hardware record `{{ reading.chips.record }}`. Quantum occupancy `{{ reading.quantum.occupancy }}`.

<table>
  <caption>Formula versus peer</caption>
  <thead>
    <tr><th>Name</th><th>Formula</th><th>Value</th><th>Peer</th><th>Holds</th></tr>
  </thead>
  <tbody>
    <tr v-for="row in reading.intelligence.rows" :key="row.name">
      <td>{{ row.name }}</td>
      <td><code>{{ row.formula }}</code></td>
      <td>{{ row.value }}</td>
      <td>{{ row.peer }}</td>
      <td>{{ row.value === row.peer }}</td>
    </tr>
  </tbody>
</table>

## Live occupancy doors

<table>
  <thead>
    <tr><th>Face</th><th>API</th></tr>
  </thead>
  <tbody>
    <tr v-for="row in reading.apis" :key="'api-' + row.face">
      <td>{{ row.face }}↔{{ row.opposite }}</td>
      <td><a :href="row.path">{{ row.name }}</a></td>
    </tr>
  </tbody>
</table>

Peer AI rows `{{ reading.peers.ai.length }}`. Peer quantum rows `{{ reading.peers.quantum.length }}`. Peer hardware rows `{{ reading.peers.hardware.length }}`. Rows appear only when live API payloads are supplied.

::: info JSON
`curl -sS https://unreal.uuidna.com/models` · `npm run unreal -- qpu_models`
:::
