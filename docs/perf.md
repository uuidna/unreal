---
title: Unreal speed
description: Fourteen tick and stat-unit faces, eight Epic performance tiles, five budget methods on the BindingPoint. Tick empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal speed <Badge type="warning" text="tick empty" />

<script setup>
import { qpuUnrealSpeedOf } from '../src/perf.ts'
const perf = qpuUnrealSpeedOf()
</script>

Product `{{ perf.product }}`. Holds `{{ perf.holds }}`. Seat `{{ perf.seat }}`. Tick `{{ perf.tick.seat }}`. Engine `{{ perf.engine }}`.

Occupancy of Unreal tick and stat unit. Not a measured frame time. Constructor occupancy vs 2^n stays at [Speed](/speed). Formula vs peer stays at [Metrics](/metrics). Quality presets stay at [Quality](/quality). Insights stay at [Insights](/insights). Serverless stays at [Scale](/scale).

## Ticks · {{ perf.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Tick</th></tr>
  </thead>
  <tbody>
    <tr v-for="t in perf.ticks" :key="t.face">
      <td>{{ t.face }}↔{{ t.opposite }}</td>
      <td>{{ t.plugin }}</td>
      <td>{{ t.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ perf.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in perf.census" :key="c.slug">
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
    <tr v-for="m in perf.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ perf.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/perf` · `curl -sS https://unreal.uuidna.com/fps`
:::
