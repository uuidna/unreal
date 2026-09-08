---
title: Unreal audit
description: Fourteen Insights probes, eight Epic trace and stat tiles, five probe methods on the BindingPoint. Trace empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal audit <Badge type="warning" text="trace empty" />

<script setup>
import { qpuUnrealAuditOf } from '../src/audit.ts'
const audit = qpuUnrealAuditOf()
</script>

Product `{{ audit.product }}`. Holds `{{ audit.holds }}`. Seat `{{ audit.seat }}`. Trace `{{ audit.trace.seat }}`. Engine `{{ audit.engine }}`.

Occupancy of Unreal Insights, traces, and stat commands. Not a live capture. MCP `qpu_audit` stays the SEO census. Formula vs peer stays at [Metrics](/metrics).

## Probes · {{ audit.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Probe</th></tr>
  </thead>
  <tbody>
    <tr v-for="p in audit.probes" :key="p.face">
      <td>{{ p.face }}↔{{ p.opposite }}</td>
      <td>{{ p.plugin }}</td>
      <td>{{ p.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ audit.handle }} Epic docs

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Docs</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in audit.census" :key="c.slug">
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
    <tr v-for="m in audit.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ audit.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/insights` · `curl -sS https://unreal.uuidna.com/trace`
:::
