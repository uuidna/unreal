---
title: Unreal collections
description: Fourteen Content Browser collection kinds, eight Epic organization tiles, five gather methods on the BindingPoint. Set empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal collections <Badge type="warning" text="set empty" />

<script setup>
import { qpuUnrealCollectionsOf } from '../src/collections.ts'
const collections = qpuUnrealCollectionsOf()
</script>

Product `{{ collections.product }}`. Holds `{{ collections.holds }}`. Seat `{{ collections.seat }}`. Set `{{ collections.set.seat }}`. Engine `{{ collections.engine }}`.

Occupancy of Content Browser collections. Not a gathered asset. The Fab vault stays at [Library](/library). Paper2D cards stay at [Card](/card). The documentation catalog stays at [Docs](/docs).

## Kinds · {{ collections.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Kind</th></tr>
  </thead>
  <tbody>
    <tr v-for="k in collections.kinds" :key="k.face">
      <td>{{ k.face }}↔{{ k.opposite }}</td>
      <td>{{ k.plugin }}</td>
      <td>{{ k.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ collections.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in collections.census" :key="c.slug">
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
    <tr v-for="m in collections.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ collections.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/collections` · `curl -sS https://unreal.uuidna.com/sets`
:::
