---
title: Metrics
description: Formula versus peer. Every row must match. Occupancy JSON is qpuCompareOf. Speed rungs stay at Speed.
outline: deep
---

# Metrics <Badge type="tip" text="holds" />

Intelligence is formula versus peer. Holds `{{ reading.holds }}`. Every row must match. Speed rungs stay at [Speed](/speed). Models occupy this table at [Models](/models).

<table>
  <thead>
    <tr><th>Name</th><th>Formula</th><th>Value</th><th>Peer</th><th>Holds</th></tr>
  </thead>
  <tbody>
    <tr v-for="row in reading.compare" :key="row.name">
      <td>{{ row.name }}</td>
      <td><code>{{ row.formula }}</code></td>
      <td>{{ row.value }}</td>
      <td>{{ row.peer }}</td>
      <td>{{ row.value === row.peer }}</td>
    </tr>
  </tbody>
</table>

::: info JSON
`curl -sS https://unreal.uuidna.com/metrics` · `curl -sS https://unreal.uuidna.com/speed`
:::
