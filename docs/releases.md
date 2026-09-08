---
title: Unreal releases
description: Fourteen named UE5 features, eight Epic release-note tiles, five cite methods on the BindingPoint. Channel empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal releases <Badge type="warning" text="channel empty" />

<script setup>
import { qpuUnrealReleasesOf } from '../src/releases.ts'
const releases = qpuUnrealReleasesOf()
</script>

Product `{{ releases.product }}`. Holds `{{ releases.holds }}`. Seat `{{ releases.seat }}`. Channel `{{ releases.channel.seat }}`. Engine `{{ releases.engine }}`.

Occupancy of Epic's UE5.0–5.7 notes. Not a live binary and not a download.

## Features · {{ releases.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Feature</th></tr>
  </thead>
  <tbody>
    <tr v-for="f in releases.features" :key="f.face">
      <td>{{ f.face }}↔{{ f.opposite }}</td>
      <td>{{ f.plugin }}</td>
      <td>{{ f.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ releases.handle }} UE5 notes

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Notes</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in releases.census" :key="c.slug">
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
    <tr v-for="m in releases.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ releases.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

[`qpu_serial_blueprint_matches_every_replica`](https://uuidna.com/theorem/qpu_serial_blueprint_matches_every_replica) · [`ve_fourteen_faces`](https://uuidna.com/theorem/ve_fourteen_faces)

::: info JSON
`curl -sS https://unreal.uuidna.com/releases` · `curl -sS https://unreal.uuidna.com/versions`
:::
