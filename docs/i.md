---
title: Unreal i
description: Fourteen i iotas, eight i.uuidna.com tiles, five name methods on the BindingPoint. Iota empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal i <Badge type="warning" text="iota empty" />

<script setup>
import { qpuUnrealIOf } from '../src/i.ts'
const i = qpuUnrealIOf()
</script>

Product `{{ i.product }}`. Holds `{{ i.holds }}`. Seat `{{ i.seat }}`. Iota `{{ i.iota.seat }}`. Host `{{ i.iota.host }}`. Engine `{{ i.engine }}`.

Occupancy of the named i host `i.uuidna.com`. One licence, no wildcard. Not a filled identity. Glyphs stay at [Icons](/icons). Insights stay at [Insights](/insights). Inner↔outer stays at [Involution](/involution). Frames stay at [Imagine](/imagine). Locales stay at [i18n](/locales). Chrome must not `startsWith('/i')`.

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Iotas · {{ i.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Iota</th></tr>
  </thead>
  <tbody>
    <tr v-for="n in i.iotas" :key="n.face">
      <td>{{ n.face }}↔{{ n.opposite }}</td>
      <td>{{ n.plugin }}</td>
      <td>{{ n.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ i.handle }} i.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in i.census" :key="c.slug">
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
    <tr v-for="m in i.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ i.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/i` · `curl -sS https://unreal.uuidna.com/iota`
:::
