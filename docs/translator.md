---
title: Unreal translator
description: Fourteen localization cultures, eight Epic dashboard and PO tiles, five gather methods on the BindingPoint. Culture empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal translator <Badge type="warning" text="culture empty" />

<script setup>
import { qpuUnrealTranslatorOf } from '../src/translator.ts'
const translator = qpuUnrealTranslatorOf()
</script>

Product `{{ translator.product }}`. Holds `{{ translator.holds }}`. Seat `{{ translator.seat }}`. Culture `{{ translator.culture.seat }}`. Engine `{{ translator.engine }}`.

Occupancy of the localization dashboard and cultures. Not a translated string. Narrative stays at [Literature](/literature).

## Cultures · {{ translator.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Culture</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in translator.cultures" :key="c.face">
      <td>{{ c.face }}↔{{ c.opposite }}</td>
      <td>{{ c.plugin }}</td>
      <td>{{ c.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ translator.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in translator.census" :key="c.slug">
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
    <tr v-for="m in translator.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ translator.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/translator` · `curl -sS https://unreal.uuidna.com/locale`
:::
