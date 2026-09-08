---
title: Unreal quality
description: Fourteen scalability grades, eight Epic device-profile tiles, five grade methods on the BindingPoint. Preset empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal quality <Badge type="warning" text="preset empty" />

<script setup>
import { qpuUnrealQualityOf } from '../src/quality.ts'
const quality = qpuUnrealQualityOf()
</script>

Product `{{ quality.product }}`. Holds `{{ quality.holds }}`. Seat `{{ quality.seat }}`. Preset `{{ quality.preset.seat }}`. Engine `{{ quality.engine }}`.

Occupancy of scalability groups and quality presets. Not a live quality cvar. Serverless scale stays at `/scale`. Lookdev stays at [Art](/art).

## Grades · {{ quality.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Grade</th></tr>
  </thead>
  <tbody>
    <tr v-for="g in quality.grades" :key="g.face">
      <td>{{ g.face }}↔{{ g.opposite }}</td>
      <td>{{ g.plugin }}</td>
      <td>{{ g.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ quality.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in quality.census" :key="c.slug">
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
    <tr v-for="m in quality.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ quality.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/quality` · `curl -sS https://unreal.uuidna.com/presets`
:::
