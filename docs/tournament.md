---
title: Unreal Tournament
description: Five classic modes on the BindingPoint pentagram. Two tetra teams. Fourteen ladder rounds on the VE faces. Match seat empty. Pawn empty.
outline: deep
---

# Unreal Tournament <Badge type="warning" text="match empty" />

<script setup>
import QpuTournament from './.vitepress/theme/QpuTournament.vue'
import { qpuUnrealTournamentOf } from '../src/tournament.ts'
const tourney = qpuUnrealTournamentOf(0)
</script>

<QpuTournament />

Product `{{ tourney.product }}`. Holds `{{ tourney.holds }}`. Match seat `{{ tourney.match.seat }}`. Pawn `{{ tourney.pawn.seat }}`. Player `{{ tourney.player }}`.

Red `{{ tourney.teams[0].rotor }}` tetra `{{ tourney.teams[0].tetra }}` · Blue `{{ tourney.teams[1].rotor }}` tetra `{{ tourney.teams[1].tetra }}`. Slots `{{ tourney.slots.length }}`. Ladder `{{ tourney.ladder.length }}`.

## Modes · BindingPoint

<table>
  <thead>
    <tr><th>Mode</th><th>Point</th><th>Play</th></tr>
  </thead>
  <tbody>
    <tr v-for="m in tourney.modes" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Ladder · {{ tourney.faces }} rounds

<table>
  <thead>
    <tr><th>Round</th><th>Mode</th><th>Arena</th></tr>
  </thead>
  <tbody>
    <tr v-for="r in tourney.ladder" :key="r.round">
      <td>{{ r.round }}</td>
      <td>{{ r.mode }}</td>
      <td>{{ r.arena }}</td>
    </tr>
  </tbody>
</table>

[`pentagram_single_stroke`](https://uuidna.com/theorem/pentagram_single_stroke) · [`merkaba_vertices_are_two_tetrahedra`](https://uuidna.com/theorem/merkaba_vertices_are_two_tetrahedra) · [`qpu_live_and_ui_are_ve_faces`](https://uuidna.com/theorem/qpu_live_and_ui_are_ve_faces)

::: info JSON
`curl -sS https://unreal.uuidna.com/tournament`
:::
