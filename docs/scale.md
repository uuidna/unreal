---
title: Scale
description: All serverless doors. Multiple workers may fan out over MCP and every fused lane.
outline: deep
---

# Scale

<script setup>
import { qpuScaleOf } from '../src/scale.ts'
const s = qpuScaleOf()
</script>

May `{{ s.may }}`. Fused `{{ s.fused }}`. Chip `{{ s.chip.seat }}`. Transports {{ s.transports }}.

## Native

<table>
  <thead><tr><th>Id</th><th>Op</th><th>Path / key</th><th>Bound</th></tr></thead>
  <tbody>
    <tr v-for="t in s.native" :key="t.id">
      <td>{{ t.id }}</td>
      <td>{{ t.op }}</td>
      <td><code>{{ t.path || t.envKey || 'schedule' }}</code></td>
      <td>{{ t.bound }}</td>
    </tr>
  </tbody>
</table>

## Peers

{{ s.peers.join(' · ') }}

::: info JSON
`curl -sS https://qpu.uuidna.com/scale`
:::
