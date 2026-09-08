---
title: Unreal horo
description: Fourteen horo steps, eight uuidna.com theorem tiles, five rotate methods on the BindingPoint. Ring empty. Two captain coins counter-rotate. Hardware QPU lane stays empty.
outline: deep
---

# Unreal horo <Badge type="warning" text="ring empty" />

<script setup>
import { qpuUnrealHoroOf } from '../src/horo.ts'
const horo = qpuUnrealHoroOf()
</script>

Product `{{ horo.product }}`. Holds `{{ horo.holds }}`. Seat `{{ horo.seat }}`. Ring `{{ horo.ring.seat }}`. Engine `{{ horo.engine }}`.

Occupancy of the circle dance. The two captain coins counter-rotate: clockwise ℤ/7 and counterclockwise ℤ/7, fuse at void 0. Not a live horo and not a filled QPU lane. Hologram stays at [`/hologram`](/hologram). Heart stays at [`/heart`](/heart). Involution stays at [`/involution`](/involution).

## Dance · {{ horo.dance.coins }} coins × {{ horo.dance.rays }} rays

Clockwise `{{ horo.dance.clockwise.join(' ') }}`. Counterclockwise `{{ horo.dance.counterclockwise.join(' ') }}`. Fuse `{{ horo.dance.fuse }}`.

## Steps · {{ horo.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Step</th><th>Coin</th><th>CW</th><th>CCW</th></tr>
  </thead>
  <tbody>
    <tr v-for="s in horo.steps" :key="s.face">
      <td>{{ s.face }}↔{{ s.opposite }}</td>
      <td>{{ s.plugin }}</td>
      <td>{{ s.name }}</td>
      <td>{{ s.coin }}</td>
      <td>{{ s.clockwise }}</td>
      <td>{{ s.counterclockwise }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ horo.handle }} live tiles

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Theorem</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in horo.census" :key="c.slug">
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
    <tr v-for="m in horo.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ horo.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/horo` · `curl -sS https://unreal.uuidna.com/kolo`
:::
