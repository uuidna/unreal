---
title: Unreal human
description: Fourteen MetaHuman parts, eight Epic body and groom tiles, five rig methods on the BindingPoint. Figure empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal human <Badge type="warning" text="figure empty" />

<script setup>
import { qpuUnrealHumanOf } from '../src/human.ts'
const human = qpuUnrealHumanOf()
</script>

Product `{{ human.product }}`. Holds `{{ human.holds }}`. Seat `{{ human.seat }}`. Figure `{{ human.figure.seat }}`. Engine `{{ human.engine }}`.

Occupancy of MetaHuman body, face, and groom. Not a spawned pawn. `/face/N` stays the vector-equilibrium faces. Visemes stay at [Speech](/speech).

## Parts · {{ human.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Part</th></tr>
  </thead>
  <tbody>
    <tr v-for="p in human.parts" :key="p.face">
      <td>{{ p.face }}↔{{ p.opposite }}</td>
      <td>{{ p.plugin }}</td>
      <td>{{ p.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ human.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in human.census" :key="c.slug">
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
    <tr v-for="m in human.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ human.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/human` · `curl -sS https://unreal.uuidna.com/metahuman`
:::
