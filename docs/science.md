---
title: Unreal science domains
description: Fourteen plugin-face sciences, eight Epic industry uses, five computational methods on the BindingPoint pentagram. UnrealEditor empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal science domains <Badge type="warning" text="editor empty" />

<script setup>
import { qpuUnrealScienceOf } from '../src/science.ts'
const science = qpuUnrealScienceOf()
</script>

Product `{{ science.product }}`. Holds `{{ science.holds }}`. Seat `{{ science.seat }}`. Engine `{{ science.engine }}`.

## Domains · {{ science.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Science</th></tr>
  </thead>
  <tbody>
    <tr v-for="d in science.domains" :key="d.face">
      <td>{{ d.face }}↔{{ d.opposite }}</td>
      <td>{{ d.plugin }}</td>
      <td>{{ d.name }}</td>
    </tr>
  </tbody>
</table>

## Industries · {{ science.handle }} Epic uses

<table>
  <thead>
    <tr><th>Industry</th><th>Filter</th><th>Uses</th></tr>
  </thead>
  <tbody>
    <tr v-for="i in science.industries" :key="i.slug">
      <td>{{ i.name }}</td>
      <td>{{ i.filter }}</td>
      <td><a :href="i.href">/uses/{{ i.slug }}</a></td>
    </tr>
  </tbody>
</table>

## Methods · BindingPoint

<table>
  <thead>
    <tr><th>Method</th><th>Point</th><th>Play</th></tr>
  </thead>
  <tbody>
    <tr v-for="m in science.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Labs · tetra

{{ science.labs.map(l => l.name + ' · ' + l.stream).join(' · ') }}

[`ve_fourteen_faces`](https://uuidna.com/theorem/ve_fourteen_faces) · [`pentagram_single_stroke`](https://uuidna.com/theorem/pentagram_single_stroke) · [`merkaba_vertices_are_two_tetrahedra`](https://uuidna.com/theorem/merkaba_vertices_are_two_tetrahedra)

::: info JSON
`curl -sS https://unreal.uuidna.com/science` · `curl -sS https://unreal.uuidna.com/domains`
:::
