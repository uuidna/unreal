---
title: Unreal speech
description: Fourteen voice phones, eight Epic MetaHuman and viseme tiles, five speak methods on the BindingPoint. Voice empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal speech <Badge type="warning" text="voice empty" />

<script setup>
import { qpuUnrealSpeechOf } from '../src/speech.ts'
const speech = qpuUnrealSpeechOf()
</script>

Product `{{ speech.product }}`. Holds `{{ speech.holds }}`. Seat `{{ speech.seat }}`. Voice `{{ speech.voice.seat }}`. Engine `{{ speech.engine }}`.

Occupancy of voice, visemes, and MetaHuman audio-to-face. Not a spoken line. MetaSounds stay at [Music](/music). Narrative stays at [Literature](/literature).

## Phones · {{ speech.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Phone</th></tr>
  </thead>
  <tbody>
    <tr v-for="p in speech.phones" :key="p.face">
      <td>{{ p.face }}↔{{ p.opposite }}</td>
      <td>{{ p.plugin }}</td>
      <td>{{ p.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ speech.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in speech.census" :key="c.slug">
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
    <tr v-for="m in speech.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ speech.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/speech` · `curl -sS https://unreal.uuidna.com/voice`
:::
