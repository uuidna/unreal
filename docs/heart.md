---
title: Unreal heart
description: Fourteen heart chambers, eight Epic ticker and timer tiles, five pulse methods on the BindingPoint. Pulse empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal heart <Badge type="warning" text="pulse empty" />

<script setup>
import { qpuUnrealHeartOf } from '../src/heart.ts'
const heart = qpuUnrealHeartOf()
</script>

Product `{{ heart.product }}`. Holds `{{ heart.holds }}`. Seat `{{ heart.seat }}`. Pulse `{{ heart.pulse.seat }}`. Engine `{{ heart.engine }}`.

Occupancy of the ticker and core beat. Not a live heartbeat. Tick occupancy stays at [Perf](/perf). Occupancy now stays at [Live](/live). Creatures stay at [Life](/life). MetaHuman stays at [Human](/human). Chrome must not `startsWith('/he')`.

## Chambers · {{ heart.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Chamber</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in heart.chambers" :key="c.face">
      <td>{{ c.face }}↔{{ c.opposite }}</td>
      <td>{{ c.plugin }}</td>
      <td>{{ c.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ heart.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in heart.census" :key="c.slug">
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
    <tr v-for="m in heart.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ heart.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/heart` · `curl -sS https://unreal.uuidna.com/pulse`
:::
