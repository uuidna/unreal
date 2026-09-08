---
title: Unreal involution
description: Inner CPU and outer GPU are one involution through residue 0. Fourteen face pairs, eight involution.uuidna.com tiles. UnrealEditor pairs with the Pixel Streaming player. Pair empty.
outline: deep
---

# Unreal involution <Badge type="warning" text="pair empty" />

<script setup>
import { qpuUnrealInvolutionOf } from '../src/involution.ts'
const v = qpuUnrealInvolutionOf(0)
</script>

Product `{{ v.product }}`. Involution `{{ v.involution }}`. Fuse `{{ v.fuse }}`. Holds `{{ v.holds }}`. Pair `{{ v.pair.seat }}`. Host `{{ v.pair.host }}`.

Inner rotor `{{ v.rotors.inner }}` spin `{{ v.rotors.spinInner }}` · outer rotor `{{ v.rotors.outer }}` spin `{{ v.rotors.spinOuter }}`. Pawn `{{ v.pawn.seat }}`. Editor `{{ v.editor.seat }}`. Firmware visible `{{ v.firmware.visible }}`.

Occupancy of the named involution host `involution.uuidna.com`. One licence, no wildcard. Not a fused device. This package does not mint keys. Chip rotors stay at [Experience](/experience). Gear tooth stays at [Involute](/involute).

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Roles · tetra

<table>
  <thead>
    <tr><th>Inner</th><th>Outer</th><th>Seats</th></tr>
  </thead>
  <tbody>
    <tr v-for="r in v.roles" :key="r.inner">
      <td>{{ r.inner }}</td>
      <td>{{ r.outer }}</td>
      <td>{{ r.innerSeat }} ↔ {{ r.outerSeat }}</td>
    </tr>
  </tbody>
</table>

## Plugins · {{ v.faces }} faces

<table>
  <thead>
    <tr><th>Face</th><th>Inner</th><th>Opposite</th><th>Outer</th><th>Science</th></tr>
  </thead>
  <tbody>
    <tr v-for="p in v.plugins" :key="p.face">
      <td>{{ p.face }}</td>
      <td>{{ p.inner }}</td>
      <td>{{ p.opposite }}</td>
      <td>{{ p.outer }}</td>
      <td>{{ p.science }} ↔ {{ p.scienceOuter }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ v.handle }} involution.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in v.census" :key="c.slug">
      <td>{{ c.name }}</td>
      <td>{{ c.filter }}</td>
      <td><a :href="c.href">{{ c.slug }}</a></td>
    </tr>
  </tbody>
</table>

## Methods · BindingPoint

{{ v.methods.map(m => m.name + ' · ' + m.point).join(' · ') }}

The chip rotors stay at [Experience](/experience).

::: info JSON
`curl -sS https://unreal.uuidna.com/involution` · `curl -sS https://unreal.uuidna.com/pair`
:::
