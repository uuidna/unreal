---
title: Unreal life
description: Fourteen life creatures, eight life.uuidna.com tiles, five spawn methods on the BindingPoint. Creature empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal life <Badge type="warning" text="creature empty" />

<script setup>
import { qpuUnrealLifeOf } from '../src/life.ts'
const life = qpuUnrealLifeOf()
</script>

Product `{{ life.product }}`. Holds `{{ life.holds }}`. Seat `{{ life.seat }}`. Creature `{{ life.creature.seat }}`. Host `{{ life.creature.host }}`. Engine `{{ life.engine }}`.

Occupancy of the named life host `life.uuidna.com`. One licence, no wildcard. Not a spawned pawn. Occupancy now stays at [Live](/live). MetaHuman stays at [Human](/human). Clips stay at [Animation](/animation). The pawn stays at [Player](/player). Alias is `/creature`, never `/lives`.

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Creatures · {{ life.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Creature</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in life.creatures" :key="c.face">
      <td>{{ c.face }}↔{{ c.opposite }}</td>
      <td>{{ c.plugin }}</td>
      <td>{{ c.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ life.handle }} life.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in life.census" :key="c.slug">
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
    <tr v-for="m in life.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ life.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/life` · `curl -sS https://unreal.uuidna.com/creature`
:::
