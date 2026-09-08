---
title: Unreal theorems
description: Fourteen sealed uuidna keys on plugin faces, eight live theorem tiles on the handle. Mint empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal theorems <Badge type="warning" text="mint empty" />

<script setup>
import { qpuUnrealTheoremsOf } from '../src/theorems.ts'
const theorems = qpuUnrealTheoremsOf()
</script>

Product `{{ theorems.product }}`. Holds `{{ theorems.holds }}`. Seat `{{ theorems.seat }}`. Mint `{{ theorems.mint.seat }}`. Engine `{{ theorems.engine }}`.

Occupancy of keys the kernel already sealed `by decide`. This worker cites; it does not mint. The file census stays at [`/standing`](/standing).

## Faces · {{ theorems.faceCount }} plugin keys

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Key</th></tr>
  </thead>
  <tbody>
    <tr v-for="f in theorems.faces" :key="f.face">
      <td>{{ f.face }}↔{{ f.opposite }}</td>
      <td>{{ f.plugin }}</td>
      <td><code>{{ f.name }}</code></td>
    </tr>
  </tbody>
</table>

## Census · {{ theorems.handle }} live tiles

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Theorem</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in theorems.census" :key="c.slug">
      <td>{{ c.name }}</td>
      <td>{{ c.filter }}</td>
      <td><a :href="c.href">/theorem/{{ c.slug }}</a></td>
    </tr>
  </tbody>
</table>

## Methods · BindingPoint

<table>
  <thead>
    <tr><th>Method</th><th>Point</th><th>Play</th></tr>
  </thead>
  <tbody>
    <tr v-for="m in theorems.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ theorems.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/theorems` · `curl -sS https://unreal.uuidna.com/cited`
:::
