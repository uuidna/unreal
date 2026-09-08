---
title: Unreal os
description: Fourteen os images, eight os.uuidna.com tiles, five install methods on the BindingPoint. Iso empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal os <Badge type="warning" text="iso empty" />

<script setup>
import { qpuUnrealOsOf } from '../src/os.ts'
const os = qpuUnrealOsOf()
</script>

Product `{{ os.product }}`. Holds `{{ os.holds }}`. Seat `{{ os.seat }}`. Iso `{{ os.iso.seat }}`. Host `{{ os.iso.host }}`. Engine `{{ os.engine }}`.

Occupancy of the named os host `os.uuidna.com`. One licence, no wildcard. Not a written disk. Alpine netboot stays at [Boot](/boot). Distros stay at [Linux](/linux). The uuidna apex stays at [uuidna](/uuidna) (alias [kernel](/kernel)). Door is `/install`.

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Images · {{ os.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Image</th></tr>
  </thead>
  <tbody>
    <tr v-for="n in os.images" :key="n.face">
      <td>{{ n.face }}↔{{ n.opposite }}</td>
      <td>{{ n.plugin }}</td>
      <td>{{ n.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ os.handle }} os.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in os.census" :key="c.slug">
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
    <tr v-for="m in os.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ os.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/install` · `curl -sS https://unreal.uuidna.com/iso`
:::
