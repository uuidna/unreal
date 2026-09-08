---
title: Unreal calc
description: Fourteen calc pads, eight calc.uuidna.com tiles, five add methods on the BindingPoint. Pad empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal calc <Badge type="warning" text="pad empty" />

<script setup>
import { qpuUnrealCalcOf } from '../src/calc.ts'
const calc = qpuUnrealCalcOf()
</script>

Product `{{ calc.product }}`. Holds `{{ calc.holds }}`. Seat `{{ calc.seat }}`. Pad `{{ calc.pad.seat }}`. Host `{{ calc.pad.host }}`. Engine `{{ calc.engine }}`.

Occupancy of the named calc host `calc.uuidna.com`. One licence, no wildcard. Not a computed result. FMath stays at [Math](/math). Formula versus peer stays at [Metrics](/metrics). Constructor versus 2^n stays at [Speed](/speed). Tick occupancy stays at [Perf](/perf). Clay stays at [Millennium](/millennium).

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Pads · {{ calc.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Pad</th></tr>
  </thead>
  <tbody>
    <tr v-for="p in calc.pads" :key="p.face">
      <td>{{ p.face }}↔{{ p.opposite }}</td>
      <td>{{ p.plugin }}</td>
      <td>{{ p.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ calc.handle }} calc.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in calc.census" :key="c.slug">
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
    <tr v-for="m in calc.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ calc.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/calc` · `curl -sS https://unreal.uuidna.com/compute`
:::
