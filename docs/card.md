---
title: Unreal card
description: Fourteen Paper2D and CommonUI ranks, eight Epic card tiles, five deal methods on the BindingPoint. Deck empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal card <Badge type="warning" text="deck empty" />

<script setup>
import { qpuUnrealCardOf } from '../src/card.ts'
const card = qpuUnrealCardOf()
</script>

Product `{{ card.product }}`. Holds `{{ card.holds }}`. Seat `{{ card.seat }}`. Deck `{{ card.deck.seat }}`. Engine `{{ card.engine }}`.

Occupancy of Paper2D sprites, CommonUI, and widget cards. Not a dealt hand. The Open Graph hero stays at [OG](/og). UMG layout stays at [Design](/design). The chessboard stays at [Chess](/chess).

## Ranks · {{ card.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Rank</th></tr>
  </thead>
  <tbody>
    <tr v-for="r in card.ranks" :key="r.face">
      <td>{{ r.face }}↔{{ r.opposite }}</td>
      <td>{{ r.plugin }}</td>
      <td>{{ r.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ card.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in card.census" :key="c.slug">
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
    <tr v-for="m in card.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ card.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/card` · `curl -sS https://unreal.uuidna.com/deck`
:::
