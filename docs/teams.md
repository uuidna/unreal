---
title: Unreal teams
description: Fourteen named teams, eight Epic team-id and faction tiles, five join methods on the BindingPoint. Roster empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal teams <Badge type="warning" text="roster empty" />

<script setup>
import { qpuUnrealTeamsOf } from '../src/teams.ts'
const teams = qpuUnrealTeamsOf()
</script>

Product `{{ teams.product }}`. Holds `{{ teams.holds }}`. Seat `{{ teams.seat }}`. Roster `{{ teams.roster.seat }}`. Engine `{{ teams.engine }}`. Fourteen sides.

Occupancy of named teams. Not a live match. Lineup positions stay at [Squad](/squad). Titles stay at [Games](/games). GAS stays at [Battle](/battle). The pawn stays at [Player](/player). The ladder stays at [Tournament](/tournament). Chrome must not `startsWith('/te')` — that steals theorems.

## Sides · {{ teams.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Team</th></tr>
  </thead>
  <tbody>
    <tr v-for="s in teams.sides" :key="s.face">
      <td>{{ s.face }}↔{{ s.opposite }}</td>
      <td>{{ s.plugin }}</td>
      <td>{{ s.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ teams.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in teams.census" :key="c.slug">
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
    <tr v-for="m in teams.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ teams.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/teams` · `curl -sS https://unreal.uuidna.com/factions`
:::
