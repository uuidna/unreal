---
title: Unreal message
description: Fourteen Message Bus envelopes, eight Epic messaging tiles, five route methods on the BindingPoint. Inbox empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal message <Badge type="warning" text="inbox empty" />

<script setup>
import { qpuUnrealMessageOf } from '../src/message.ts'
const message = qpuUnrealMessageOf()
</script>

Product `{{ message.product }}`. Holds `{{ message.holds }}`. Seat `{{ message.seat }}`. Inbox `{{ message.inbox.seat }}`. Engine `{{ message.engine }}`.

Occupancy of the Unreal Message Bus, UDP/TCP messaging, and Message RPC. Not a live packet. Events stay at [Events](/events). MCP stays JSON-RPC. Speech stays at [Speech](/speech).

## Envelopes · {{ message.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Envelope</th></tr>
  </thead>
  <tbody>
    <tr v-for="e in message.envelopes" :key="e.face">
      <td>{{ e.face }}↔{{ e.opposite }}</td>
      <td>{{ e.plugin }}</td>
      <td>{{ e.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ message.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in message.census" :key="c.slug">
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
    <tr v-for="m in message.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ message.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/message` · `curl -sS https://unreal.uuidna.com/bus`
:::
