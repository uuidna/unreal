---
title: Unreal imagine
description: Fourteen imagine frames, eight imagine.uuidna.com tiles, five prompt methods on the BindingPoint. Frame empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal imagine <Badge type="warning" text="frame empty" />

<script setup>
import { qpuUnrealImagineOf } from '../src/imagine.ts'
const imagine = qpuUnrealImagineOf()
</script>

Product `{{ imagine.product }}`. Holds `{{ imagine.holds }}`. Seat `{{ imagine.seat }}`. Frame `{{ imagine.frame.seat }}`. Host `{{ imagine.frame.host }}`. Engine `{{ imagine.engine }}`.

Occupancy of the named imagine host `imagine.uuidna.com`. One licence, no wildcard. Not a generated still. Lookdev stays at [Art](/art). The Open Graph hero stays at [OG](/og). The CDN stays at [CDN](/cdn).

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Frames · {{ imagine.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Frame</th></tr>
  </thead>
  <tbody>
    <tr v-for="f in imagine.frames" :key="f.face">
      <td>{{ f.face }}↔{{ f.opposite }}</td>
      <td>{{ f.plugin }}</td>
      <td>{{ f.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ imagine.handle }} imagine.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in imagine.census" :key="c.slug">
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
    <tr v-for="m in imagine.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ imagine.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/imagine` · `curl -sS https://unreal.uuidna.com/vision`
:::
