---
title: Unreal graph
description: Fourteen Blueprint, Material, Niagara, and Anim nodes, eight Epic graph tiles, five wire methods on the BindingPoint. Pin empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal graph <Badge type="warning" text="pin empty" />

<script setup>
import { qpuUnrealGraphOf } from '../src/graph.ts'
const graph = qpuUnrealGraphOf()
</script>

Product `{{ graph.product }}`. Holds `{{ graph.holds }}`. Seat `{{ graph.seat }}`. Pin `{{ graph.pin.seat }}`. Engine `{{ graph.engine }}`.

Occupancy of Blueprint, Material, Niagara, and Anim graphs. Not a compiled Blueprint. MetaSounds stay at [Music](/music). Behavior trees stay at [Strategies](/strategies). Lookdev stays at [Art](/art).

## Nodes · {{ graph.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Node</th></tr>
  </thead>
  <tbody>
    <tr v-for="n in graph.nodes" :key="n.face">
      <td>{{ n.face }}↔{{ n.opposite }}</td>
      <td>{{ n.plugin }}</td>
      <td>{{ n.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ graph.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in graph.census" :key="c.slug">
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
    <tr v-for="m in graph.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ graph.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/graph` · `curl -sS https://unreal.uuidna.com/nodes`
:::
