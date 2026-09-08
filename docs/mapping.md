---
title: Unreal bindings
description: Fourteen Enhanced Input trigger faces, eight Epic documentation tiles, five mapping methods on the BindingPoint. Mapper empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal bindings <Badge type="warning" text="mapper empty" />

<script setup>
import { qpuUnrealBindingsOf } from '../src/mapping.ts'
const mapping = qpuUnrealBindingsOf()
</script>

Product `{{ mapping.product }}`. Holds `{{ mapping.holds }}`. Seat `{{ mapping.seat }}`. Mapper `{{ mapping.mapper.seat }}`. Engine `{{ mapping.engine }}`.

Occupancy of the mapping context. The fused provider census stays at [`/bindings`](/bindings). Kind `qpu` never binds.

## Triggers · {{ mapping.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Trigger</th></tr>
  </thead>
  <tbody>
    <tr v-for="t in mapping.triggers" :key="t.face">
      <td>{{ t.face }}↔{{ t.opposite }}</td>
      <td>{{ t.plugin }}</td>
      <td>{{ t.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ mapping.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in mapping.census" :key="c.slug">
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
    <tr v-for="m in mapping.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ mapping.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

[`width_is_the_binding_point_0`](https://uuidna.com/theorem/width_is_the_binding_point_0) · [`naming_the_binding_point_is_total`](https://uuidna.com/theorem/naming_the_binding_point_is_total) · [`pentagram_single_stroke`](https://uuidna.com/theorem/pentagram_single_stroke)

::: info JSON
`curl -sS https://unreal.uuidna.com/mapping` · `curl -sS https://unreal.uuidna.com/input`
:::
