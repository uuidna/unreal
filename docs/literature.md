---
title: Unreal literature
description: Fourteen narrative folios, eight Epic localization and sequencer tiles, five cite methods on the BindingPoint. Page empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal literature <Badge type="warning" text="page empty" />

<script setup>
import { qpuUnrealLiteratureOf } from '../src/literature.ts'
const literature = qpuUnrealLiteratureOf()
</script>

Product `{{ literature.product }}`. Holds `{{ literature.holds }}`. Seat `{{ literature.seat }}`. Page `{{ literature.page.seat }}`. Engine `{{ literature.engine }}`.

Occupancy of narrative, localization, and sequencer text. Not a written book. The combinatorial book stays at [Poems](/poems).

## Folios · {{ literature.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Folio</th></tr>
  </thead>
  <tbody>
    <tr v-for="f in literature.folios" :key="f.face">
      <td>{{ f.face }}↔{{ f.opposite }}</td>
      <td>{{ f.plugin }}</td>
      <td>{{ f.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ literature.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in literature.census" :key="c.slug">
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
    <tr v-for="m in literature.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ literature.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/literature` · `curl -sS https://unreal.uuidna.com/narrative`
:::
