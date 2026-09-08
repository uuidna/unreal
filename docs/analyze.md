---
title: Unreal analyze
description: Fourteen analyze probes, eight analyze.uuidna.com tiles, five probe methods on the BindingPoint. Probe empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal analyze <Badge type="warning" text="probe empty" />

<script setup>
import { qpuUnrealAnalyzeOf } from '../src/analyze.ts'
const analyze = qpuUnrealAnalyzeOf()
</script>

Product `{{ analyze.product }}`. Holds `{{ analyze.holds }}`. Seat `{{ analyze.seat }}`. Probe `{{ analyze.probe.seat }}`. Host `{{ analyze.probe.host }}`. Engine `{{ analyze.engine }}`.

Occupancy of the named analyze host `analyze.uuidna.com`. One licence, no wildcard. Not a captured trace. Insights stay at [Insights](/insights). Named audit stays at [Ledger](/audit). Formula versus peer stays at [Metrics](/metrics). Tick occupancy stays at [Perf](/perf).

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Probes · {{ analyze.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Probe</th></tr>
  </thead>
  <tbody>
    <tr v-for="p in analyze.probes" :key="p.face">
      <td>{{ p.face }}↔{{ p.opposite }}</td>
      <td>{{ p.plugin }}</td>
      <td>{{ p.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ analyze.handle }} analyze.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in analyze.census" :key="c.slug">
      <td>{{ c.name }}</td>
      <td>{{ c.filter }}</td>
      <td><a :href="c.href">{{ c.slug }}</a></td>
    </tr>
  </tbody>
</table>

## Methods · BindingPoint

<table>
  <thead>
    <tr><th>Method</th><th>Point</th><th>Play</th></tr>
  </thead>
  <tbody>
    <tr v-for="m in analyze.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ analyze.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/analyze` · `curl -sS https://unreal.uuidna.com/probe`
:::
