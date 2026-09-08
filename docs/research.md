---
title: Unreal research
description: Fourteen research labs, eight research.uuidna.com tiles, five cite methods on the BindingPoint. Lab empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal research <Badge type="warning" text="lab empty" />

<script setup>
import { qpuUnrealResearchOf } from '../src/research.ts'
const research = qpuUnrealResearchOf()
</script>

Product `{{ research.product }}`. Holds `{{ research.holds }}`. Seat `{{ research.seat }}`. Lab `{{ research.lab.seat }}`. Host `{{ research.lab.host }}`. Engine `{{ research.engine }}`.

Occupancy of the named research host `research.uuidna.com`. One licence, no wildcard. Not a minted theorem. The research-software paper stays at [Paper](/paper). Cited keys stay at [Theorems](/theorems). The pupil stays at [Academy](/academy). Domains stay at [Science](/science). The shelf stays at [Docs](/docs). This package does not mint keys.

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Labs · {{ research.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Lab</th></tr>
  </thead>
  <tbody>
    <tr v-for="l in research.labs" :key="l.face">
      <td>{{ l.face }}↔{{ l.opposite }}</td>
      <td>{{ l.plugin }}</td>
      <td>{{ l.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ research.handle }} research.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in research.census" :key="c.slug">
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
    <tr v-for="m in research.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ research.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/research` · `curl -sS https://unreal.uuidna.com/lab`
:::
