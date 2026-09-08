---
title: Unreal art
description: Fourteen lookdev surfaces, eight Epic documentation tiles, five look methods on the BindingPoint. Canvas empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal art <Badge type="warning" text="canvas empty" />

<script setup>
import { qpuUnrealArtOf } from '../src/art.ts'
const art = qpuUnrealArtOf()
</script>

Product `{{ art.product }}`. Holds `{{ art.holds }}`. Seat `{{ art.seat }}`. Canvas `{{ art.canvas.seat }}`. Engine `{{ art.engine }}`.

Occupancy of materials, textures, and lookdev. Not a rendered frame and not a shipped still.

## Looks · {{ art.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Look</th></tr>
  </thead>
  <tbody>
    <tr v-for="l in art.looks" :key="l.face">
      <td>{{ l.face }}↔{{ l.opposite }}</td>
      <td>{{ l.plugin }}</td>
      <td>{{ l.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ art.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in art.census" :key="c.slug">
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
    <tr v-for="m in art.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ art.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/art` · `curl -sS https://unreal.uuidna.com/look`
:::
