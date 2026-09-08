---
title: Unreal chat
description: Fourteen chat rooms, eight chat.uuidna.com tiles, five join methods on the BindingPoint. Room empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal chat <Badge type="warning" text="room empty" />

<script setup>
import { qpuUnrealChatOf } from '../src/chat.ts'
const chat = qpuUnrealChatOf()
</script>

Product `{{ chat.product }}`. Holds `{{ chat.holds }}`. Seat `{{ chat.seat }}`. Room `{{ chat.room.seat }}`. Host `{{ chat.room.host }}`. Engine `{{ chat.engine }}`.

Occupancy of the named chat host `chat.uuidna.com`. One licence, no wildcard. Not a spoken line. The Message Bus stays at [Message](/message). JSON-RPC stays at `/mcp`. The listen table stays at [Events](/events). Visemes stay at [Speech](/speech). Auth stays at [Auth](/auth).

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Rooms · {{ chat.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Room</th></tr>
  </thead>
  <tbody>
    <tr v-for="r in chat.rooms" :key="r.face">
      <td>{{ r.face }}↔{{ r.opposite }}</td>
      <td>{{ r.plugin }}</td>
      <td>{{ r.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ chat.handle }} chat.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in chat.census" :key="c.slug">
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
    <tr v-for="m in chat.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ chat.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/chat` · `curl -sS https://unreal.uuidna.com/room`
:::
