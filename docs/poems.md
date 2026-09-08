---
title: Unreal combinatorial book
description: Ten sonnets times fourteen lines is 10^14 occupancy seats. Eight Wikipedia tiles on the handle. Verse empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal combinatorial book <Badge type="warning" text="verse empty" />

<script setup>
import { qpuUnrealPoemsOf } from '../src/poems.ts'
const poems = qpuUnrealPoemsOf()
</script>

Product `{{ poems.product }}`. Holds `{{ poems.holds }}`. Seat `{{ poems.seat }}`. Verse `{{ poems.verse.seat }}`. Engine `{{ poems.engine }}`.

Volume `{{ poems.volume }}` = 10^{{ poems.faces }}. Handle span `{{ poems.handleSpan }}` = 16^{{ poems.handle }}. Beats `{{ poems.beats }}` = {{ poems.faces }} · {{ poems.seal }}. Occupancy exceeds naming. The uuid still fits.

Census: [A Hundred Thousand Billion Poems]({{ poems.wiki }}). The kernel seals the power; this worker holds no verse.

## Lines · {{ poems.faces }} plugin faces

<table>
  <thead>
    <tr><th>Line</th><th>Plugin</th><th>Face</th></tr>
  </thead>
  <tbody>
    <tr v-for="l in poems.lines" :key="l.line">
      <td>{{ l.line }}</td>
      <td>{{ l.plugin }}</td>
      <td>{{ l.face }}↔{{ l.opposite }}</td>
    </tr>
  </tbody>
</table>

## Sonnets · seal_ten

{{ poems.sonnets.map(s => s.sonnet + ' · residue ' + s.residue).join(' · ') }}

## Census · {{ poems.handle }} Wikipedia tiles

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Wiki</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in poems.census" :key="c.slug">
      <td>{{ c.name }}</td>
      <td>{{ c.filter }}</td>
      <td><a :href="c.href">/wiki/{{ c.slug }}</a></td>
    </tr>
  </tbody>
</table>

## Methods · BindingPoint

<table>
  <thead>
    <tr><th>Method</th><th>Point</th><th>Play</th></tr>
  </thead>
  <tbody>
    <tr v-for="m in poems.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ poems.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

[`literature_sonnet_measure`](https://uuidna.com/theorem/literature_sonnet_measure) · [`literature_sonnet_volume`](https://uuidna.com/theorem/literature_sonnet_volume) · [`combinatorial_book_exceeds_handles`](https://uuidna.com/theorem/combinatorial_book_exceeds_handles) · [`combinatorial_book_fits_the_uuid`](https://uuidna.com/theorem/combinatorial_book_fits_the_uuid)

::: info JSON
`curl -sS https://unreal.uuidna.com/poems` · `curl -sS https://unreal.uuidna.com/sonnet`
:::
