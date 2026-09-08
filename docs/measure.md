---
title: Unreal measure
description: Fourteen measure gauges, eight measure.uuidna.com tiles, five gauge methods on the BindingPoint. Gauge empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal measure <Badge type="warning" text="gauge empty" />

<script setup>
import { qpuUnrealMeasureOf } from '../src/measure.ts'
const measure = qpuUnrealMeasureOf()
</script>

Product `{{ measure.product }}`. Holds `{{ measure.holds }}`. Seat `{{ measure.seat }}`. Gauge `{{ measure.gauge.seat }}`. Host `{{ measure.gauge.host }}`. Engine `{{ measure.engine }}`.

Occupancy of the named measure host `measure.uuidna.com`. One licence, no wildcard. Not a recorded metric. Formula versus peer stays at [Metrics](/metrics). Constructor versus 2^n stays at [Speed](/speed). Tick occupancy stays at [Perf](/perf). Probes stay at [Analyze](/analyze). Alias is `/gauge`, never `/meter`.

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Gauges · {{ measure.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Gauge</th></tr>
  </thead>
  <tbody>
    <tr v-for="g in measure.gauges" :key="g.face">
      <td>{{ g.face }}↔{{ g.opposite }}</td>
      <td>{{ g.plugin }}</td>
      <td>{{ g.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ measure.handle }} measure.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in measure.census" :key="c.slug">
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
    <tr v-for="m in measure.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ measure.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/measure` · `curl -sS https://unreal.uuidna.com/gauge`
:::
