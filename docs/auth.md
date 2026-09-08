---
title: Unreal auth
description: Fourteen session claims, eight auth.uuidna.com tiles, five challenge methods on the BindingPoint. Session empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal auth <Badge type="warning" text="session empty" />

<script setup>
import { qpuUnrealAuthOf } from '../src/auth.ts'
const auth = qpuUnrealAuthOf()
</script>

Product `{{ auth.product }}`. Holds `{{ auth.holds }}`. Seat `{{ auth.seat }}`. Session `{{ auth.session.seat }}`. Host `{{ auth.session.host }}`. Engine `{{ auth.engine }}`.

Occupancy of the named auth host `auth.uuidna.com`. One licence, no wildcard. Not a logged-in user. The empty chip stays at [Seat](/seat). ENetRole stays at [Roles](/roles). Pixel Streaming stays at [Player](/player). Fused providers stay at [Bindings](/bindings).

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Claims · {{ auth.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Claim</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in auth.claims" :key="c.face">
      <td>{{ c.face }}↔{{ c.opposite }}</td>
      <td>{{ c.plugin }}</td>
      <td>{{ c.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ auth.handle }} auth.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in auth.census" :key="c.slug">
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
    <tr v-for="m in auth.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ auth.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/auth` · `curl -sS https://unreal.uuidna.com/session`
:::
