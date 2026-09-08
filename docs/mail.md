---
title: Unreal mail
description: Fourteen mailboxes, eight mail.uuidna.com tiles, five enqueue methods on the BindingPoint. Mailbox empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal mail <Badge type="warning" text="mailbox empty" />

<script setup>
import { qpuUnrealMailOf } from '../src/mail.ts'
const mail = qpuUnrealMailOf()
</script>

Product `{{ mail.product }}`. Holds `{{ mail.holds }}`. Seat `{{ mail.seat }}`. Mailbox `{{ mail.mailbox.seat }}`. Host `{{ mail.mailbox.host }}`. Engine `{{ mail.engine }}`.

Occupancy of the named mail host `mail.uuidna.com`. One licence, no wildcard. Not a delivered letter. The Message Bus stays at [Message](/message). Chat stays at [Chat](/chat). The user manual stays at [Manual](/manual).

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Boxes · {{ mail.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Box</th></tr>
  </thead>
  <tbody>
    <tr v-for="b in mail.boxes" :key="b.face">
      <td>{{ b.face }}↔{{ b.opposite }}</td>
      <td>{{ b.plugin }}</td>
      <td>{{ b.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ mail.handle }} mail.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in mail.census" :key="c.slug">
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
    <tr v-for="m in mail.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ mail.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/mail` · `curl -sS https://unreal.uuidna.com/post`
:::
