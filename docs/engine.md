---
title: Unreal Engine
description: Occupancy of Unreal Engine documentation. Fourteen Building Virtual Worlds faces, C++ BindingPoint, Reflection census. Compile empty. When never.
outline: deep
---

# Unreal Engine <Badge type="warning" text="compile empty" />

Product `{{ reading.product }}`. Holds `{{ reading.holds }}`. When `{{ reading.when }}`. Seat `{{ reading.seat }}`. Compile `{{ reading.compile.seat }}`.

Occupancy of [Unreal Engine documentation]({{ reading.landing }}). Not a live compile and not a crawl.
<!-- TODO: chrome notes stay in src/; drop startsWith from the plane -->
 Chrome must not `startsWith('/en')`.

## Worlds · {{ reading.faces }} faces

[Building Virtual Worlds]({{ reading.worlds.href }}).

<table>
  <thead>
    <tr><th>Face</th><th>World</th></tr>
  </thead>
  <tbody>
    <tr v-for="w in reading.worlds.faces" :key="'w-' + w.face">
      <td>{{ w.face }}↔{{ w.opposite }}</td>
      <td><a :href="w.href">{{ w.name }}</a></td>
    </tr>
  </tbody>
</table>

## Programming · {{ reading.pentagram }} BindingPoint

[Programming with C++]({{ reading.programming.href }}). Language `{{ reading.programming.language }}`.

<table>
  <thead>
    <tr><th>Point</th><th>Topic</th></tr>
  </thead>
  <tbody>
    <tr v-for="m in reading.programming.methods" :key="'p-' + m.point">
      <td>{{ m.point }}</td>
      <td><a :href="m.href">{{ m.name }}</a></td>
    </tr>
  </tbody>
</table>

## Reflection · {{ reading.handle }} census

[Reflection System]({{ reading.reflection.href }}).

<table>
  <thead>
    <tr><th>Tile</th><th>Macro</th></tr>
  </thead>
  <tbody>
    <tr v-for="r in reading.reflection.census" :key="r.name">
      <td>{{ r.name }}</td>
      <td><a :href="r.href">{{ r.name }}</a></td>
    </tr>
  </tbody>
</table>

::: info JSON
`curl -sS https://unreal.uuidna.com/engine`
:::
