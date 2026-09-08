---
title: Unreal radio
description: Fourteen radio bands, eight radio.uuidna.com tiles, five tune methods on the BindingPoint. Tuner empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal radio <Badge type="warning" text="tuner empty" />

<script setup>
import { qpuUnrealRadioOf } from '../src/radio.ts'
const radio = qpuUnrealRadioOf()
</script>

Product `{{ radio.product }}`. Holds `{{ radio.holds }}`. Seat `{{ radio.seat }}`. Tuner `{{ radio.tuner.seat }}`. Host `{{ radio.tuner.host }}`. Engine `{{ radio.engine }}`.

Occupancy of the named radio host `radio.uuidna.com`. One licence, no wildcard. Not a live broadcast. MetaSounds stay at [Music](/music). Visemes stay at [Speech](/speech). Rooms stay at [Chat](/chat). The listen table stays at [Events](/events).

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Bands · {{ radio.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Band</th></tr>
  </thead>
  <tbody>
    <tr v-for="b in radio.bands" :key="b.face">
      <td>{{ b.face }}↔{{ b.opposite }}</td>
      <td>{{ b.plugin }}</td>
      <td>{{ b.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ radio.handle }} radio.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in radio.census" :key="c.slug">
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
    <tr v-for="m in radio.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ radio.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/radio` · `curl -sS https://unreal.uuidna.com/broadcast`
:::
