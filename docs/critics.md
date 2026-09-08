---
title: Unreal critics
description: Fourteen critic roles on plugin faces, eight live theorem tiles on the handle. Bench empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal critics <Badge type="warning" text="bench empty" />

<script setup>
import { qpuUnrealCriticsOf } from '../src/critics.ts'
const critics = qpuUnrealCriticsOf()
</script>

Product `{{ critics.product }}`. Holds `{{ critics.holds }}`. Seat `{{ critics.seat }}`. Bench `{{ critics.bench.seat }}`. Engine `{{ critics.engine }}`.

Occupancy of critic training. Critics train on uuidna from refuted and refused leads — computational overlap, never taste. This worker occupies the bench; it does not mint keys. Quality stays at [`/quality`](/quality). Insights stay at [`/insights`](/insights). Cited theorems stay at [`/cited`](/cited). Kernel trainer: `uuidna_critic_train`.

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Roles · {{ critics.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Critic</th></tr>
  </thead>
  <tbody>
    <tr v-for="r in critics.roles" :key="r.face">
      <td>{{ r.face }}↔{{ r.opposite }}</td>
      <td>{{ r.plugin }}</td>
      <td>{{ r.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ critics.handle }} live tiles

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Theorem</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in critics.census" :key="c.slug">
      <td>{{ c.name }}</td>
      <td>{{ c.filter }}</td>
      <td><a :href="c.href"><code>{{ c.slug }}</code></a></td>
    </tr>
  </tbody>
</table>

## Methods · BindingPoint

<table>
  <thead>
    <tr><th>Method</th><th>Point</th><th>Play</th></tr>
  </thead>
  <tbody>
    <tr v-for="m in critics.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ critics.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/critics` · `curl -sS https://unreal.uuidna.com/reviews`
:::
