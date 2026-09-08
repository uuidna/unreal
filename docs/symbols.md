---
title: Unreal symbols
description: Fourteen debug-symbol names, eight Epic callstack tiles, five resolve methods on the BindingPoint. Stack empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal symbols <Badge type="warning" text="stack empty" />

<script setup>
import { qpuUnrealSymbolsOf } from '../src/symbols.ts'
const symbols = qpuUnrealSymbolsOf()
</script>

Product `{{ symbols.product }}`. Holds `{{ symbols.holds }}`. Seat `{{ symbols.seat }}`. Stack `{{ symbols.stack.seat }}`. Engine `{{ symbols.engine }}`.

Occupancy of debug symbols and callstack names. Not a resolved frame. Slate marks stay at [Icons](/icons). Glyphs stay the icons alias. Insights stay at [Insights](/insights). Trace stays at `/trace`.

## Names · {{ symbols.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Symbol</th></tr>
  </thead>
  <tbody>
    <tr v-for="n in symbols.names" :key="n.face">
      <td>{{ n.face }}↔{{ n.opposite }}</td>
      <td>{{ n.plugin }}</td>
      <td>{{ n.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ symbols.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in symbols.census" :key="c.slug">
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
    <tr v-for="m in symbols.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ symbols.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/symbols` · `curl -sS https://unreal.uuidna.com/sigils`
:::
