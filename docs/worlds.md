---
title: Unreal worlds
description: Fourteen World Partition layers, eight Epic documentation tiles, five stream methods on the BindingPoint. Level empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal worlds <Badge type="warning" text="level empty" />

<script setup>
import { qpuUnrealWorldsOf } from '../src/worlds.ts'
const worlds = qpuUnrealWorldsOf()
</script>

Product `{{ worlds.product }}`. Holds `{{ worlds.holds }}`. Seat `{{ worlds.seat }}`. Level `{{ worlds.level.seat }}`. Engine `{{ worlds.engine }}`.

Occupancy of World Partition. Not a loaded `UWorld` and not a streamed map.

## Layers · {{ worlds.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Layer</th></tr>
  </thead>
  <tbody>
    <tr v-for="l in worlds.layers" :key="l.face">
      <td>{{ l.face }}↔{{ l.opposite }}</td>
      <td>{{ l.plugin }}</td>
      <td>{{ l.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ worlds.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in worlds.census" :key="c.slug">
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
    <tr v-for="m in worlds.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ worlds.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/worlds` · `curl -sS https://unreal.uuidna.com/levels`
:::
