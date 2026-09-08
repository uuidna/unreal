---
title: Unreal named audit
description: Fourteen ledger faces, eight audit.uuidna.com tiles, five attest methods on the BindingPoint. Ledger empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal named audit <Badge type="warning" text="ledger empty" />

<script setup>
import { qpuUnrealLedgerOf } from '../src/ledger.ts'
const ledger = qpuUnrealLedgerOf()
</script>

Product `{{ ledger.product }}`. Holds `{{ ledger.holds }}`. Seat `{{ ledger.seat }}`. Ledger `{{ ledger.ledger.seat }}`. Host `{{ ledger.ledger.host }}`. Engine `{{ ledger.engine }}`.

Occupancy of the named audit host `audit.uuidna.com`. One licence, no wildcard. Not a written finding. Unreal Insights stays at [Insights](/insights). MCP `qpu_audit` stays the SEO census. Formula vs peer stays at [Metrics](/metrics). Standing stays at [Standing](/standing).

Census asserts URL shape (https + hostname + pathname), not a live HTTP 200.

## Faces · {{ ledger.lattice }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Ledger</th></tr>
  </thead>
  <tbody>
    <tr v-for="f in ledger.faces" :key="f.face">
      <td>{{ f.face }}↔{{ f.opposite }}</td>
      <td>{{ f.plugin }}</td>
      <td>{{ f.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ ledger.handle }} audit.uuidna.com

<table>
  <thead>
    <tr><th>Tile</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in ledger.census" :key="c.slug">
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
    <tr v-for="m in ledger.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ ledger.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/audit` · `curl -sS https://unreal.uuidna.com/ledger`
:::
