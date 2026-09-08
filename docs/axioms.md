---
title: Unreal axioms
description: Fourteen uuidna Lean wings on plugin faces, eight live /lean tiles on the handle. Axiom empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal axioms <Badge type="warning" text="axiom empty" />

<script setup>
import { qpuUnrealAxiomsOf } from '../src/axioms.ts'
const axioms = qpuUnrealAxiomsOf()
</script>

Product `{{ axioms.product }}`. Holds `{{ axioms.holds }}`. Seat `{{ axioms.seat }}`. Axiom `{{ axioms.axiom.seat }}`. Engine `{{ axioms.engine }}`.

Occupancy of axiom *files* the kernel already sealed. This worker adds none. Keys live at [`/theorems`](/theorems). The file census stays at [`/standing`](/standing).

## Faces · {{ axioms.faceCount }} plugin wings

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>File</th></tr>
  </thead>
  <tbody>
    <tr v-for="f in axioms.faces" :key="f.face">
      <td>{{ f.face }}↔{{ f.opposite }}</td>
      <td>{{ f.plugin }}</td>
      <td><code>{{ f.name }}</code></td>
    </tr>
  </tbody>
</table>

## Census · {{ axioms.handle }} live tiles

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Lean</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in axioms.census" :key="c.slug">
      <td>{{ c.name }}</td>
      <td>{{ c.filter }}</td>
      <td><a :href="c.href">/lean/{{ c.slug }}</a></td>
    </tr>
  </tbody>
</table>

## Methods · BindingPoint

<table>
  <thead>
    <tr><th>Method</th><th>Point</th><th>Play</th></tr>
  </thead>
  <tbody>
    <tr v-for="m in axioms.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ axioms.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/axioms` · `curl -sS https://unreal.uuidna.com/wings`
:::
