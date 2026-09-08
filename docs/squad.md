---
title: Unreal tournament player roles
description: Fourteen lineup positions, eight Epic tournament tiles, five assign methods on the BindingPoint. Position empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal tournament player roles <Badge type="warning" text="position empty" />

<script setup>
import { qpuUnrealSquadOf } from '../src/squad.ts'
const squad = qpuUnrealSquadOf()
</script>

Product `{{ squad.product }}`. Holds `{{ squad.holds }}`. Seat `{{ squad.seat }}`. Position `{{ squad.position.seat }}`. Engine `{{ squad.engine }}`.

Occupancy of the tournament lineup. Not a possessed pawn. Pixel Streaming stays at [Player](/player). The ladder stays at [Tournament](/tournament). ENetRole stays at [Roles](/roles). UMG layout stays at [Design](/design). GAS stays at [Battle](/battle).

## Positions · {{ squad.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Position</th></tr>
  </thead>
  <tbody>
    <tr v-for="p in squad.positions" :key="p.face">
      <td>{{ p.face }}↔{{ p.opposite }}</td>
      <td>{{ p.plugin }}</td>
      <td>{{ p.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ squad.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in squad.census" :key="c.slug">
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
    <tr v-for="m in squad.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ squad.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/squad` · `curl -sS https://unreal.uuidna.com/lineup`
:::
