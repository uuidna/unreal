---
title: QPU intelligence
description: Same uuidna models occupancy as /models. Intelligence is formula versus peer on live occupancy APIs. When never.
outline: deep
---

# QPU intelligence

Same reading as [Models](/models). Intelligence is whether formula equals peer. Invented `{{ reading.invented }}`. Holds `{{ reading.holds }}`. Compare holds `{{ reading.intelligence.holds }}`.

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

`curl -sS https://unreal.uuidna.com/intelligence`
