---
title: Unreal fonts
description: Fourteen Slate and UMG typefaces, eight Epic font-asset tiles, five shape methods on the BindingPoint. Type empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal fonts <Badge type="warning" text="type empty" />

<script setup>
import { qpuUnrealFontsOf } from '../src/fonts.ts'
const fonts = qpuUnrealFontsOf()
</script>

Product `{{ fonts.product }}`. Holds `{{ fonts.holds }}`. Seat `{{ fonts.seat }}`. Type `{{ fonts.type.seat }}`. Engine `{{ fonts.engine }}`.

Occupancy of composite fonts and font faces. Not a drawn glyph. Vector-equilibrium faces stay at `/face/N`. Lookdev stays at [Art](/art). UMG layout stays at [Design](/design). Icons stay at [Icons](/icons).

## Typefaces · {{ fonts.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Typeface</th></tr>
  </thead>
  <tbody>
    <tr v-for="t in fonts.typefaces" :key="t.face">
      <td>{{ t.face }}↔{{ t.opposite }}</td>
      <td>{{ t.plugin }}</td>
      <td>{{ t.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ fonts.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in fonts.census" :key="c.slug">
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
    <tr v-for="m in fonts.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ fonts.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/fonts` · `curl -sS https://unreal.uuidna.com/typeface`
:::
