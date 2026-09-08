---
title: Unreal uuidna
description: Fourteen kernel faces, eight uuidna.com tiles, five cite methods on the BindingPoint. Apex empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal uuidna <Badge type="warning" text="apex empty" />

<script setup>
import { qpuUnrealKernelOf } from '../src/kernel.ts'
const kernel = qpuUnrealKernelOf()
</script>

Product `{{ kernel.product }}`. Holds `{{ kernel.holds }}`. Seat `{{ kernel.seat }}`. Apex `{{ kernel.apex.seat }}`. Host `{{ kernel.apex.host }}`. Engine `{{ kernel.engine }}`.

Occupancy of the named kernel host `uuidna.com`. Already one licence, no wildcard. Not a minted theorem. This package does not mint keys. Cited keys stay at [Theorems](/theorems). Lean wings stay at [Axioms](/axioms). Clay stays at [Millennium](/millennium). The file census stays at [Standing](/standing). Face pairs stay at [Involution](/involution). Apex `uuidna.com` stays the kernel.

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Faces · {{ kernel.lattice }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Kernel</th></tr>
  </thead>
  <tbody>
    <tr v-for="f in kernel.faces" :key="f.face">
      <td>{{ f.face }}↔{{ f.opposite }}</td>
      <td>{{ f.plugin }}</td>
      <td>{{ f.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ kernel.handle }} uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in kernel.census" :key="c.slug">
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
    <tr v-for="m in kernel.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ kernel.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/uuidna` · `curl -sS https://unreal.uuidna.com/kernel`
:::
