---
title: Unreal music
description: Fourteen audio graphs, eight Epic documentation tiles, five mix methods on the BindingPoint. Score empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal music <Badge type="warning" text="score empty" />

<script setup>
import { qpuUnrealMusicOf } from '../src/music.ts'
const music = qpuUnrealMusicOf()
</script>

Product `{{ music.product }}`. Holds `{{ music.holds }}`. Seat `{{ music.seat }}`. Score `{{ music.score.seat }}`. Engine `{{ music.engine }}`.

Occupancy of MetaSounds and the audio mixer. Not a playing mix and not a streamed soundtrack.

## Graphs · {{ music.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Graph</th></tr>
  </thead>
  <tbody>
    <tr v-for="g in music.graphs" :key="g.face">
      <td>{{ g.face }}↔{{ g.opposite }}</td>
      <td>{{ g.plugin }}</td>
      <td>{{ g.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ music.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in music.census" :key="c.slug">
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
    <tr v-for="m in music.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ music.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/music` · `curl -sS https://unreal.uuidna.com/audio`
:::
