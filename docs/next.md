---
title: Unreal next
description: Fourteen next lanes, eight next.uuidna.com tiles, five preview methods on the BindingPoint. Canary empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal next <Badge type="warning" text="canary empty" />

<script setup>
import { qpuUnrealNextOf } from '../src/next.ts'
const next = qpuUnrealNextOf()
</script>

Product `{{ next.product }}`. Holds `{{ next.holds }}`. Seat `{{ next.seat }}`. Canary `{{ next.canary.seat }}`. Host `{{ next.canary.host }}`. Engine `{{ next.engine }}`.

Occupancy of the named next host `next.uuidna.com`. One licence, no wildcard. Not a shipped release. The occupancy clock stays at [Realize](/realize). UE5 notes stay at [Releases](/releases). The kernel apex stays at [uuidna](/uuidna). Payload stays OpenNext.

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Lanes · {{ next.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Lane</th></tr>
  </thead>
  <tbody>
    <tr v-for="l in next.lanes" :key="l.face">
      <td>{{ l.face }}↔{{ l.opposite }}</td>
      <td>{{ l.plugin }}</td>
      <td>{{ l.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ next.handle }} next.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in next.census" :key="c.slug">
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
    <tr v-for="m in next.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ next.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/next` · `curl -sS https://unreal.uuidna.com/canary`
:::
