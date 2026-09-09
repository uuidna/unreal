---
title: Unreal worlds
description: Build any world from fourteen Unreal Engine faces on serverless ops. Compile empty. Hardware any. When never.
outline: deep
---

# Worlds <Badge type="warning" text="compile empty" />

Product `{{ reading.product }}`. Holds `{{ reading.holds }}`. Any `{{ reading.any }}`. Seat `{{ reading.seat }}`. Compile `{{ reading.compile.seat }}`. Hardware any.

Occupancy of [Building Virtual Worlds]({{ reading.hub }}). Console `npm run unreal -- qpu_worlds`. Chrome must not steal `/boot`.

<table>
  <thead>
    <tr><th>Face</th><th>World</th></tr>
  </thead>
  <tbody>
    <tr v-for="w in reading.worlds" :key="'w-' + w.face">
      <td>{{ w.face }}↔{{ w.opposite }}</td>
      <td><a :href="w.href">{{ w.name }}</a></td>
    </tr>
  </tbody>
</table>

::: info JSON
`curl -sS https://unreal.uuidna.com/worlds` · `npm run unreal -- qpu_worlds`
:::
