---
title: Unreal involute
description: Fourteen involute teeth, eight involute.uuidna.com tiles, five mesh methods on the BindingPoint. Tooth empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal involute <Badge type="warning" text="tooth empty" />

<script setup>
import { qpuUnrealInvoluteOf } from '../src/involute.ts'
const involute = qpuUnrealInvoluteOf()
</script>

Product `{{ involute.product }}`. Holds `{{ involute.holds }}`. Seat `{{ involute.seat }}`. Tooth `{{ involute.tooth.seat }}`. Host `{{ involute.tooth.host }}`. Engine `{{ involute.engine }}`.

Occupancy of the named involute host `involute.uuidna.com`. One licence, no wildcard. Not a meshed gear. Inner↔outer stays at [Involution](/involution). Chip rotors stay at [Experience](/experience). Pair stays at [Pair](/pair).

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Teeth · {{ involute.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Tooth</th></tr>
  </thead>
  <tbody>
    <tr v-for="t in involute.teeth" :key="t.face">
      <td>{{ t.face }}↔{{ t.opposite }}</td>
      <td>{{ t.plugin }}</td>
      <td>{{ t.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ involute.handle }} involute.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in involute.census" :key="c.slug">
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
    <tr v-for="m in involute.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ involute.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/involute` · `curl -sS https://unreal.uuidna.com/gear`
:::
