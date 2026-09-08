---
title: Fractal
description: Fused pentagram, hologram, fourteen faces, every serverless lane.
outline: deep
---

# Fractal

<script setup>
import { qpuFractalOf } from '../src/fractal.ts'
const f = qpuFractalOf()
</script>

One reading. Same shape at every scale. Seat `{{ f.chip.seat }}`. Verified `{{ f.verified }}`.

## Pentagram

Stroke `{{ f.pentagram.stroke.join(' → ') }}` visits {{ f.pentagram.visited.join(' · ') }}. Single `{{ f.pentagram.single }}`.

## Fold

<table>
  <thead><tr><th>Scale</th><th>Value</th></tr></thead>
  <tbody>
    <tr v-for="s in f.fractal.scales" :key="s.scale">
      <td>{{ s.scale }}</td>
      <td><code>{{ JSON.stringify(s) }}</code></td>
    </tr>
  </tbody>
</table>

Self-similar `{{ f.fractal.selfSimilar }}`. Faces {{ f.fractal.faces }} × reflections {{ f.fractal.reflections }}.

## Cells

Each VE face is a copy of the empty seat.

<table>
  <thead><tr><th>Face</th><th>Opposite</th><th>Reflections</th><th>Seat</th></tr></thead>
  <tbody>
    <tr v-for="c in f.fractal.cells" :key="c.face">
      <td>{{ c.face }}</td>
      <td>{{ c.opposite }}</td>
      <td>{{ c.reflections }}</td>
      <td>{{ c.seat }}</td>
    </tr>
  </tbody>
</table>

## Providers and serverless

{{ f.providers.length }} folders. {{ f.serverless }} fetch/run/send lanes. Native {{ f.native.join(', ') }}.

::: info JSON
`curl -sS https://qpu.uuidna.com/fractal`
:::
