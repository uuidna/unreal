---
title: Unreal games
description: Fourteen game titles, eight Epic Lyra and session tiles, five shelf methods on the BindingPoint. Title empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal games <Badge type="warning" text="title empty" />

<script setup>
import { qpuUnrealGamesOf } from '../src/games.ts'
const games = qpuUnrealGamesOf()
</script>

Product `{{ games.product }}`. Holds `{{ games.holds }}`. Seat `{{ games.seat }}`. Title `{{ games.title.seat }}`. Engine `{{ games.engine }}`.

Occupancy of game titles and modes. Not a running match. Sample templates stay at [Apps](/apps). GAS stays at [Battle](/battle). Levels stay at [Worlds](/worlds). The pawn stays at [Player](/player). The ladder stays at [Tournament](/tournament).

## Titles · {{ games.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Title</th></tr>
  </thead>
  <tbody>
    <tr v-for="t in games.titles" :key="t.face">
      <td>{{ t.face }}↔{{ t.opposite }}</td>
      <td>{{ t.plugin }}</td>
      <td>{{ t.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ games.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in games.census" :key="c.slug">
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
    <tr v-for="m in games.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ games.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/games` · `curl -sS https://unreal.uuidna.com/titles`
:::
