---
title: Unreal icons
description: Fourteen Slate style-set marks, eight Epic editor-icon tiles, five cite methods on the BindingPoint. Icon empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal icons <Badge type="warning" text="icon empty" />

<script setup>
import { qpuUnrealIconsOf } from '../src/icons.ts'
const icons = qpuUnrealIconsOf()
</script>

Product `{{ icons.product }}`. Holds `{{ icons.holds }}`. Seat `{{ icons.seat }}`. Icon `{{ icons.icon.seat }}`. Engine `{{ icons.engine }}`.

Occupancy of Slate style sets and editor icons. Not a painted glyph. Lookdev stays at [Art](/art). UMG layout stays at [Design](/design). Paper2D stays at [Card](/card). Fonts stay at [Fonts](/fonts).

## Marks · {{ icons.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Mark</th></tr>
  </thead>
  <tbody>
    <tr v-for="m in icons.marks" :key="m.face">
      <td>{{ m.face }}↔{{ m.opposite }}</td>
      <td>{{ m.plugin }}</td>
      <td>{{ m.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ icons.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in icons.census" :key="c.slug">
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
    <tr v-for="m in icons.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ icons.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/icons` · `curl -sS https://unreal.uuidna.com/glyphs`
:::
