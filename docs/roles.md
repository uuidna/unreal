---
title: Unreal roles
description: Fourteen ENetRole and replication faces, eight Epic networking tiles, five replicate methods on the BindingPoint. Role empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal roles <Badge type="warning" text="role empty" />

<script setup>
import { qpuUnrealRolesOf } from '../src/roles.ts'
const roles = qpuUnrealRolesOf()
</script>

Product `{{ roles.product }}`. Holds `{{ roles.holds }}`. Seat `{{ roles.seat }}`. Role `{{ roles.role.seat }}`. Engine `{{ roles.engine }}`.

Occupancy of ENetRole and replication authority. Not a possessed pawn. Pixel Streaming stays at [Player](/player). GAS stays at [Battle](/battle). Enhanced Input stays at [Mapping](/mapping).

## Faces · {{ roles.lattice }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Role</th></tr>
  </thead>
  <tbody>
    <tr v-for="f in roles.faces" :key="f.face">
      <td>{{ f.face }}↔{{ f.opposite }}</td>
      <td>{{ f.plugin }}</td>
      <td>{{ f.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ roles.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in roles.census" :key="c.slug">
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
    <tr v-for="m in roles.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ roles.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/roles` · `curl -sS https://unreal.uuidna.com/netrole`
:::
