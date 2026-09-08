---
title: Unreal Academy
description: Fourteen plugin-face courses, eight Epic certificate tiles, five educator methods on the BindingPoint pentagram. Pupil empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal Academy <Badge type="warning" text="pupil empty" />

<script setup>
import { qpuUnrealAcademyOf } from '../src/academy.ts'
const academy = qpuUnrealAcademyOf()
</script>

Product `{{ academy.product }}`. Holds `{{ academy.holds }}`. Seat `{{ academy.seat }}`. Pupil `{{ academy.pupil.seat }}`. Engine `{{ academy.engine }}`.

## Courses · {{ academy.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Course</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in academy.courses" :key="c.face">
      <td>{{ c.face }}↔{{ c.opposite }}</td>
      <td>{{ c.plugin }}</td>
      <td>{{ c.name }}</td>
    </tr>
  </tbody>
</table>

## Certificates · {{ academy.handle }} handle tiles

<table>
  <thead>
    <tr><th>Certificate</th><th>Filter</th><th>Academy</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in academy.certificates" :key="c.slug">
      <td>{{ c.name }}</td>
      <td>{{ c.filter }}</td>
      <td><a :href="c.href">/{{ c.slug }}</a></td>
    </tr>
  </tbody>
</table>

## Methods · BindingPoint

<table>
  <thead>
    <tr><th>Method</th><th>Point</th><th>Play</th></tr>
  </thead>
  <tbody>
    <tr v-for="m in academy.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ academy.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

[`ve_fourteen_faces`](https://uuidna.com/theorem/ve_fourteen_faces) · [`pentagram_single_stroke`](https://uuidna.com/theorem/pentagram_single_stroke) · [`merkaba_vertices_are_two_tetrahedra`](https://uuidna.com/theorem/merkaba_vertices_are_two_tetrahedra)

::: info JSON
`curl -sS https://unreal.uuidna.com/academy` · `curl -sS https://unreal.uuidna.com/school`
:::
