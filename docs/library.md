---
title: Unreal library
description: Fourteen Fab, Quixel, and vault packs, eight Epic content tiles, five browse methods on the BindingPoint. Vault empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal library <Badge type="warning" text="vault empty" />

<script setup>
import { qpuUnrealLibraryOf } from '../src/library.ts'
const library = qpuUnrealLibraryOf()
</script>

Product `{{ library.product }}`. Holds `{{ library.holds }}`. Seat `{{ library.seat }}`. Vault `{{ library.vault.seat }}`. Engine `{{ library.engine }}`.

Occupancy of Fab, Quixel Bridge, and the content vault. Not a downloaded asset. Sample templates stay at [Apps](/apps). Lookdev stays at [Art](/art). The documentation catalog stays at [Docs](/docs).

## Packs · {{ library.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Pack</th></tr>
  </thead>
  <tbody>
    <tr v-for="p in library.packs" :key="p.face">
      <td>{{ p.face }}↔{{ p.opposite }}</td>
      <td>{{ p.plugin }}</td>
      <td>{{ p.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ library.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in library.census" :key="c.slug">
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
    <tr v-for="m in library.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ library.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/library` · `curl -sS https://unreal.uuidna.com/fab`
:::
