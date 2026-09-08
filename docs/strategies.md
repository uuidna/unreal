---
title: Unreal strategies
description: Fourteen behavior-tree plans, eight Epic EQS and StateTree tiles, five plan methods on the BindingPoint. Planner empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal strategies <Badge type="warning" text="planner empty" />

<script setup>
import { qpuUnrealStrategiesOf } from '../src/strategies.ts'
const strategies = qpuUnrealStrategiesOf()
</script>

Product `{{ strategies.product }}`. Holds `{{ strategies.holds }}`. Seat `{{ strategies.seat }}`. Planner `{{ strategies.planner.seat }}`. Engine `{{ strategies.engine }}`.

Occupancy of behavior trees, EQS, and StateTree. Not a running AI controller. GAS combat stays at [Battle](/battle). The ladder stays at [Tournament](/tournament).

## Plans · {{ strategies.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Plan</th></tr>
  </thead>
  <tbody>
    <tr v-for="p in strategies.plans" :key="p.face">
      <td>{{ p.face }}↔{{ p.opposite }}</td>
      <td>{{ p.plugin }}</td>
      <td>{{ p.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ strategies.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in strategies.census" :key="c.slug">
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
    <tr v-for="m in strategies.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ strategies.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/strategies` · `curl -sS https://unreal.uuidna.com/tactics`
:::
