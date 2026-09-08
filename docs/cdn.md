---
title: Unreal CDN
description: Fourteen CDN edges, eight cdn.uuidna.com tiles, five push methods on the BindingPoint. Origin empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal CDN <Badge type="warning" text="origin empty" />

<script setup>
import { qpuUnrealCdnOf } from '../src/cdn.ts'
const cdn = qpuUnrealCdnOf()
</script>

Product `{{ cdn.product }}`. Holds `{{ cdn.holds }}`. Seat `{{ cdn.seat }}`. Origin `{{ cdn.origin.seat }}`. Host `{{ cdn.origin.host }}`. Engine `{{ cdn.engine }}`.

Occupancy of the named CDN host `cdn.uuidna.com`. One licence, no wildcard. Not a cached byte. Serverless stays at [Scale](/scale). Fused providers stay at [Bindings](/bindings). Unreal style marks stay at [Icons](/icons). Typefaces stay at [Fonts](/fonts).

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Edges · {{ cdn.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Edge</th></tr>
  </thead>
  <tbody>
    <tr v-for="e in cdn.edges" :key="e.face">
      <td>{{ e.face }}↔{{ e.opposite }}</td>
      <td>{{ e.plugin }}</td>
      <td>{{ e.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ cdn.handle }} cdn.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in cdn.census" :key="c.slug">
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
    <tr v-for="m in cdn.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ cdn.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/cdn` · `curl -sS https://unreal.uuidna.com/cache`
:::
