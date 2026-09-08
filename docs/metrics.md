---
title: Metrics
description: Formula versus peer. Every speed rung is walked.
outline: deep
---

# Metrics <Badge type="tip" text="holds" />

<script setup>
import { qpuCompareOf, qpuSpeedOf } from '../src/metrics.ts'
const rows = qpuCompareOf()
const speed = qpuSpeedOf(4)
</script>

<table>
  <thead>
    <tr><th>Name</th><th>Formula</th><th>Value</th><th>Peer</th></tr>
  </thead>
  <tbody>
    <tr v-for="r in rows" :key="r.name">
      <td>{{ r.name }}</td>
      <td><code>{{ r.formula }}</code></td>
      <td>{{ r.value }}</td>
      <td>{{ r.peer }}</td>
    </tr>
  </tbody>
</table>

## Speed

Every finite IEEE 2ⁿ is walked. µs are not truncated to 32-bit.

<table>
  <thead>
    <tr><th>Name</th><th>n</th><th>2ⁿ</th><th>Walked</th><th>median µs</th></tr>
  </thead>
  <tbody>
    <tr v-for="r in speed" :key="r.name">
      <td>{{ r.name }}</td>
      <td>{{ r.n }}</td>
      <td>{{ r.amplitudes }}</td>
      <td>{{ r.walked }}</td>
      <td>{{ r.medianUs }}</td>
    </tr>
  </tbody>
</table>

::: info JSON
`curl -sS https://qpu.uuidna.com/metrics` · `curl -sS https://qpu.uuidna.com/speed`
:::
