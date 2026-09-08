---
title: Unreal locales
description: Fourteen ICU locale tags, eight Unicode CLDR tiles, five list methods on the BindingPoint. Catalog empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal locales <Badge type="warning" text="catalog empty" />

<script setup>
import { qpuUnrealLocalesOf } from '../src/locales.ts'
const locales = qpuUnrealLocalesOf()
</script>

Product `{{ locales.product }}`. Holds `{{ locales.holds }}`. Seat `{{ locales.seat }}`. Catalog `{{ locales.catalog.seat }}`. Engine `{{ locales.engine }}`.

Occupancy of the ICU/CLDR locale catalog. Not a translated string. The Unreal localization dashboard stays at [Translator](/translator). GET `/locale` stays that reading.

## Tags · {{ locales.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Tag</th></tr>
  </thead>
  <tbody>
    <tr v-for="t in locales.tags" :key="t.face">
      <td>{{ t.face }}↔{{ t.opposite }}</td>
      <td>{{ t.plugin }}</td>
      <td>{{ t.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ locales.handle }} CLDR

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in locales.census" :key="c.slug">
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
    <tr v-for="m in locales.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ locales.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/locales` · `curl -sS https://unreal.uuidna.com/i18n`
:::
