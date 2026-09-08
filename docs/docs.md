---
title: Unreal docs
description: Fourteen documentation shelves, eight Epic catalog tiles, five cite methods on the BindingPoint. Shelf empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal docs <Badge type="warning" text="shelf empty" />

<script setup>
import { qpuUnrealDocsOf } from '../src/docs.ts'
const docs = qpuUnrealDocsOf()
</script>

Product `{{ docs.product }}`. Holds `{{ docs.holds }}`. Seat `{{ docs.seat }}`. Shelf `{{ docs.shelf.seat }}`. Engine `{{ docs.engine }}`.

Occupancy of the Epic documentation catalog. Not a written page. The research paper stays at [Paper](/paper). The QPU user manual stays at [Manual](/manual).

## Shelves · {{ docs.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Shelf</th></tr>
  </thead>
  <tbody>
    <tr v-for="s in docs.shelves" :key="s.face">
      <td>{{ s.face }}↔{{ s.opposite }}</td>
      <td>{{ s.plugin }}</td>
      <td>{{ s.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ docs.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in docs.census" :key="c.slug">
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
    <tr v-for="m in docs.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ docs.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/docs` · `curl -sS https://unreal.uuidna.com/guides`
:::
