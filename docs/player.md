---
title: Unreal QPU Player
description: Pixel Streaming player for the Unreal QPU Engine. Five game-framework roles on the BindingPoint pentagram. Pawn and PlayerController empty. VitePress firmware invisible.
outline: deep
---

# Unreal QPU Player <Badge type="warning" text="pawn empty" />

<script setup>
import QpuPlayer from './.vitepress/theme/QpuPlayer.vue'
import { qpuUnrealPlayerOf } from '../src/player.ts'
const player = qpuUnrealPlayerOf(0)
</script>

<QpuPlayer />

Product `{{ player.product }}`. Holds `{{ player.holds }}`. Playing `{{ player.playing }}`. Pawn seat `{{ player.pawn.seat }}`. Controller seat `{{ player.controller.seat }}`.

Pixel Streaming `{{ player.streaming.name }}` · widget `{{ player.streaming.widget }}` · [`{{ player.streaming.href }}`]({{ player.streaming.href }}).

Local `{{ player.peers[0].name }}` on `{{ player.peers[0].rotor }}` · remote `{{ player.peers[1].name }}` on `{{ player.peers[1].rotor }}`.

## Roles · BindingPoint

<table>
  <thead>
    <tr><th>Role</th><th>Point</th><th>Play</th><th>Seat</th></tr>
  </thead>
  <tbody>
    <tr v-for="r in player.roles" :key="r.name">
      <td>{{ r.name }}</td>
      <td><code>{{ r.point }}</code></td>
      <td>{{ r.play }}</td>
      <td>{{ r.seat }}</td>
    </tr>
  </tbody>
</table>

## Pixel Streaming · trinity

<table>
  <thead>
    <tr><th>Node</th><th>Door</th></tr>
  </thead>
  <tbody>
    <tr v-for="n in player.pixel" :key="n.name">
      <td>{{ n.name }}</td>
      <td><code>{{ n.door }}</code></td>
    </tr>
  </tbody>
</table>

[`pentagram_single_stroke`](https://uuidna.com/theorem/pentagram_single_stroke) · [`qpu_live_and_ui_are_ve_faces`](https://uuidna.com/theorem/qpu_live_and_ui_are_ve_faces) · [`qpu_inner_and_outer_experience`](https://uuidna.com/theorem/qpu_inner_and_outer_experience)

::: info JSON
`curl -sS https://unreal.uuidna.com/player`
:::
