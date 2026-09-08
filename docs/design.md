---
title: Unreal design
description: Fourteen UMG and Slate widgets, eight Epic UI documentation tiles, five layout methods on the BindingPoint. Layout empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal design <Badge type="warning" text="layout empty" />

<script setup>
import { qpuUnrealDesignOf } from '../src/design.ts'
const design = qpuUnrealDesignOf()
</script>

Product `{{ design.product }}`. Holds `{{ design.holds }}`. Seat `{{ design.seat }}`. Layout `{{ design.layout.seat }}`. Engine `{{ design.engine }}`.

Occupancy of UMG, Slate, and Common UI. Not a painted widget. Lookdev stays at [Art](/art).

## Widgets · {{ design.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Widget</th></tr>
  </thead>
  <tbody>
    <tr v-for="w in design.widgets" :key="w.face">
      <td>{{ w.face }}↔{{ w.opposite }}</td>
      <td>{{ w.plugin }}</td>
      <td>{{ w.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ design.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in design.census" :key="c.slug">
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
    <tr v-for="m in design.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ design.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/design` · `curl -sS https://unreal.uuidna.com/ui`
:::
