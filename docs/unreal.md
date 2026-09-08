---
title: Unreal QPU Engine
description: Fourteen Epic plugin categories, eight engine.uuidna.com tiles, five play contexts, four Pixel Streaming tracks. UnrealEditor empty on engine.uuidna.com. VitePress is invisible firmware.
outline: deep
---

# Unreal QPU Engine <Badge type="warning" text="editor empty" />

<script setup>
import { qpuUnrealEngineOf } from '../src/unreal.ts'
const engine = qpuUnrealEngineOf()
</script>

Product `{{ engine.product }}`. Holds `{{ engine.holds }}`. UnrealEditor seat `{{ engine.editor.seat }}`. Host `{{ engine.editor.host }}`. Firmware `{{ engine.firmware.name }}` visible `{{ engine.firmware.visible }}`.

Pixel Streaming `{{ engine.streaming.name }}` · widget `{{ engine.streaming.widget }}` · [`{{ engine.streaming.href }}`]({{ engine.streaming.href }}).

Inner rotor `{{ engine.experience.inner.rotor }}` · outer rotor `{{ engine.experience.outer.rotor }}` · involution `{{ engine.experience.involution }}`.

Occupancy of the named engine host `engine.uuidna.com`. One licence, no wildcard. Experience stays at [Experience](/experience). Environment stays at [Environment](/environment).

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Plugins · {{ engine.faces }} faces

<table>
  <thead>
    <tr><th>Face</th><th>Opposite</th><th>Category</th></tr>
  </thead>
  <tbody>
    <tr v-for="p in engine.plugins" :key="p.face">
      <td>{{ p.face }}</td>
      <td>{{ p.opposite }}</td>
      <td>{{ p.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ engine.handle }} engine.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in engine.census" :key="c.slug">
      <td>{{ c.name }}</td>
      <td>{{ c.filter }}</td>
      <td><a :href="c.href">{{ c.slug }}</a></td>
    </tr>
  </tbody>
</table>

## Automation · {{ engine.handle }} filters

{{ engine.automation.join(' · ') }}

## Play · BindingPoint

<table>
  <thead>
    <tr><th>Context</th><th>Point</th></tr>
  </thead>
  <tbody>
    <tr v-for="p in engine.play" :key="p.name">
      <td>{{ p.name }}</td>
      <td><code>{{ p.point }}</code></td>
    </tr>
  </tbody>
</table>

## Pixel Streaming · tetra

<table>
  <thead>
    <tr><th>Track</th><th>Vertex</th></tr>
  </thead>
  <tbody>
    <tr v-for="s in engine.streams" :key="s.name">
      <td>{{ s.name }}</td>
      <td>{{ s.vertex }}</td>
    </tr>
  </tbody>
</table>

[`ve_fourteen_faces`](https://uuidna.com/theorem/ve_fourteen_faces) · [`pentagram_single_stroke`](https://uuidna.com/theorem/pentagram_single_stroke) · [`merkaba_vertices_are_two_tetrahedra`](https://uuidna.com/theorem/merkaba_vertices_are_two_tetrahedra) · [`qpu_inner_and_outer_experience`](https://uuidna.com/theorem/qpu_inner_and_outer_experience)

::: info JSON
`curl -sS https://unreal.uuidna.com/unreal` · `curl -sS https://unreal.uuidna.com/engine`
:::
