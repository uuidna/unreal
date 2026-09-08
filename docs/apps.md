---
title: Unreal apps
description: Fourteen sample templates, eight Epic product tiles, five cook methods on the BindingPoint. Studio empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal apps <Badge type="warning" text="studio empty" />

<script setup>
import { qpuUnrealAppsOf } from '../src/apps.ts'
const apps = qpuUnrealAppsOf()
</script>

Product `{{ apps.product }}`. Holds `{{ apps.holds }}`. Seat `{{ apps.seat }}`. Studio `{{ apps.studio.seat }}`. Engine `{{ apps.engine }}`.

Occupancy of the template shelf and the Epic product host. Not a shipped title.

## Templates · {{ apps.faces }} plugin faces

<table>
  <thead>
    <tr><th>Face</th><th>Plugin</th><th>Template</th></tr>
  </thead>
  <tbody>
    <tr v-for="t in apps.templates" :key="t.face">
      <td>{{ t.face }}↔{{ t.opposite }}</td>
      <td>{{ t.plugin }}</td>
      <td>{{ t.name }}</td>
    </tr>
  </tbody>
</table>

## Products · {{ apps.handle }} Epic tiles

<table>
  <thead>
    <tr><th>Product</th><th>Filter</th><th>Host</th></tr>
  </thead>
  <tbody>
    <tr v-for="p in apps.products" :key="p.slug">
      <td>{{ p.name }}</td>
      <td>{{ p.filter }}</td>
      <td><a :href="p.href">/{{ p.slug }}</a></td>
    </tr>
  </tbody>
</table>

## Methods · BindingPoint

<table>
  <thead>
    <tr><th>Method</th><th>Point</th><th>Play</th></tr>
  </thead>
  <tbody>
    <tr v-for="m in apps.methods" :key="m.name">
      <td>{{ m.name }}</td>
      <td><code>{{ m.point }}</code></td>
      <td>{{ m.play }}</td>
    </tr>
  </tbody>
</table>

## Tracks · tetra

{{ apps.tracks.map(t => t.name + ' · ' + t.stream).join(' · ') }}

`curl -sS https://unreal.uuidna.com/apps` · `curl -sS https://unreal.uuidna.com/products`
