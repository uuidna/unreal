---
title: Unreal battle
description: Fourteen GAS combat arenas, eight Epic Lyra and ability tiles, five fight methods on the BindingPoint. Arena empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal battle <Badge type="warning" text="arena empty" />

<script setup>
import { qpuUnrealBattleOf } from '../src/battle.ts'
const battle = qpuUnrealBattleOf()
</script>

Product `{{ battle.product }}`. Holds `{{ battle.holds }}`. Seat `{{ battle.seat }}`. Arena `{{ battle.arena.seat }}`. Engine `{{ battle.engine }}`.

Occupancy of GAS combat, weapons, and Lyra. Not a live match. The ladder stays at [Tournament](/tournament). Pixel Streaming stays at [Player](/player).

## Arenas · {{ battle.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Arena</th></tr>
  </thead>
  <tbody>
    <tr v-for="a in battle.arenas" :key="a.face">
      <td>{{ a.face }}↔{{ a.opposite }}</td>
      <td>{{ a.plugin }}</td>
      <td>{{ a.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ battle.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in battle.census" :key="c.slug">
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
    <tr v-for="m in battle.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ battle.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/battle` · `curl -sS https://unreal.uuidna.com/combat`
:::
