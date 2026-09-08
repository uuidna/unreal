---
title: Unreal linux
description: Fourteen linux distros, eight linux.uuidna.com tiles, five uname methods on the BindingPoint. Root empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal linux <Badge type="warning" text="root empty" />

<script setup>
import { qpuUnrealLinuxOf } from '../src/linux.ts'
const linux = qpuUnrealLinuxOf()
</script>

Product `{{ linux.product }}`. Holds `{{ linux.holds }}`. Seat `{{ linux.seat }}`. Root `{{ linux.root.seat }}`. Host `{{ linux.root.host }}`. Engine `{{ linux.engine }}`.

Occupancy of the named linux host `linux.uuidna.com`. One licence, no wildcard. Not a booted kernel. The uuidna apex stays at [uuidna](/uuidna) (alias [kernel](/kernel)). Alpine netboot stays at [Boot](/boot). Standing stays at [Standing](/standing).

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Distros · {{ linux.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Distro</th></tr>
  </thead>
  <tbody>
    <tr v-for="d in linux.distros" :key="d.face">
      <td>{{ d.face }}↔{{ d.opposite }}</td>
      <td>{{ d.plugin }}</td>
      <td>{{ d.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ linux.handle }} linux.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in linux.census" :key="c.slug">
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
    <tr v-for="m in linux.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ linux.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/linux` · `curl -sS https://unreal.uuidna.com/uname`
:::
