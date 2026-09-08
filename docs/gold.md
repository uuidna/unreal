---
title: Unreal gold
description: Fourteen gold veins, eight gold.uuidna.com tiles, five assay methods on the BindingPoint. Vein empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal gold <Badge type="warning" text="vein empty" />

<script setup>
import { qpuUnrealGoldOf } from '../src/gold.ts'
const gold = qpuUnrealGoldOf()
</script>

Product `{{ gold.product }}`. Holds `{{ gold.holds }}`. Seat `{{ gold.seat }}`. Vein `{{ gold.vein.seat }}`. Host `{{ gold.vein.host }}`. Engine `{{ gold.engine }}`.

Occupancy of the named gold host `gold.uuidna.com`. One licence, no wildcard. Not a minted coin. Nodes stay at [Graph](/graph). Named audit stays at [Ledger](/audit). The Open Graph hero stays at [OG](/og). The deck stays at [Card](/card).

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Veins · {{ gold.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Vein</th></tr>
  </thead>
  <tbody>
    <tr v-for="v in gold.veins" :key="v.face">
      <td>{{ v.face }}↔{{ v.opposite }}</td>
      <td>{{ v.plugin }}</td>
      <td>{{ v.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ gold.handle }} gold.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in gold.census" :key="c.slug">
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
    <tr v-for="m in gold.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ gold.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/gold` · `curl -sS https://unreal.uuidna.com/ore`
:::
