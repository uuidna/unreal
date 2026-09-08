---
title: Unreal math
description: Fourteen FMath types, eight Epic documentation tiles, five vector methods on the BindingPoint. Scalar empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal math <Badge type="warning" text="scalar empty" />

<script setup>
import { qpuUnrealMathOf } from '../src/math.ts'
const math = qpuUnrealMathOf()
</script>

Product `{{ math.product }}`. Holds `{{ math.holds }}`. Seat `{{ math.seat }}`. Scalar `{{ math.scalar.seat }}`. Engine `{{ math.engine }}`.

Occupancy of FMath, vectors, and Kismet math. Not a computed result. Clay stays at [Millennium](/millennium). Sealed keys stay at [Theorems](/theorems).

## Types · {{ math.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Type</th></tr>
  </thead>
  <tbody>
    <tr v-for="t in math.types" :key="t.face">
      <td>{{ t.face }}↔{{ t.opposite }}</td>
      <td>{{ t.plugin }}</td>
      <td>{{ t.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ math.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in math.census" :key="c.slug">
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
    <tr v-for="m in math.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ math.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/math` · `curl -sS https://unreal.uuidna.com/vectors`
:::
