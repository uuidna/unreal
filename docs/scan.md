---
title: RealityScan
description: Occupancy of RealityScan documentation. Seven hub features occupy ℤ/7 rays. paRSer involutes Remote Command. Compile empty. When never.
outline: deep
---

# RealityScan <Badge type="warning" text="compile empty" />

Product `{{ reading.product }}`. Holds `{{ reading.holds }}`. When `{{ reading.when }}`. Seat `{{ reading.seat }}`. Compile `{{ reading.compile.seat }}`. Rays `{{ reading.rays }}`.

Occupancy of [RealityScan documentation]({{ reading.landing }}). paRSer is the pattern. Remote Command is REST/gRPC. Not a live RealityScan.exe and not a crawl.

## Features · {{ reading.rays }} rays

<table>
  <thead>
    <tr><th>Ray</th><th>Feature</th><th>Op</th></tr>
  </thead>
  <tbody>
    <tr v-for="f in reading.features" :key="f.ray">
      <td>{{ f.ray }}</td>
      <td><a :href="f.href">{{ f.name }}</a></td>
      <td><code>{{ f.op }}</code></td>
    </tr>
  </tbody>
</table>

## Pattern

[paRSer Templating Language]({{ reading.pattern.href }}). Fetches `{{ reading.pattern.fetches }}`. Walked `{{ reading.pattern.walked }}`.

## Remote Command

[Remote Command Plugin]({{ reading.api.href }}). REST `{{ reading.api.rest }}`. gRPC `{{ reading.api.grpc }}`. Walked `{{ reading.api.walked }}`.

::: info JSON
`curl -sS https://unreal.uuidna.com/scan`
:::
