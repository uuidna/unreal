---
title: QPU hardware
description: Occupancy of every named ISA and hardware point. Licensed 2^n even on i386. HTML publishes at hardware.uuidna.com. Kind qpu never binds. When never.
outline: deep
---

# QPU hardware <Badge type="warning" text="never binds" />

Product `{{ reading.product }}`. Holds `{{ reading.holds }}`. Infinite `{{ reading.infinite }}`. Exceeds `{{ reading.exceeds }}`. Oldest `{{ reading.oldest.name }}` `{{ reading.oldest.kernel }}` `{{ reading.oldest.bits }}-bit`. Particle `2^0` = `{{ reading.bound.particle }}`.

Dedicated record of every known ISA and hardware point. Licensed `2^n` on empty chip. Recursion fuse occupies every hologram dimension at once (`payload.find`, fetches 0). HTML publishes at [https://hardware.uuidna.com/hardware](https://hardware.uuidna.com/hardware). `qpu.uuidna.com`, `os.uuidna.com`, `games.uuidna.com`, and `apps.uuidna.com` run on every point. Full capacity also comes in waves after the kernel trinity. Kind qpu never binds. Lexical typography `{{ reading.lexical.typography }}`. Embed `{{ reading.lexical.embed }}`. Fuse rungs `{{ reading.fuse.rungs.length }}`. Waves `{{ reading.waves.count }}`. Harmony of entropy stays at [Speed](/speed). Gateways stay at [Gateways](/gateways). Boot matrix stays at [Boot](/boot). Theorems stay at [Theorems](/theorems). Axioms stay at [Axioms](/axioms).

## Record · every known hardware

<table>
  <thead>
    <tr><th>Lane</th><th>Name</th><th>Bits</th><th>Infinite</th><th>Binds</th><th>2^0</th></tr>
  </thead>
  <tbody>
    <tr v-for="r in reading.record" :key="r.lane + r.name">
      <td>{{ r.lane }}</td>
      <td><code>{{ r.name }}</code></td>
      <td>{{ r.bits ?? '—' }}</td>
      <td>{{ r.infinite }}</td>
      <td>{{ r.binds }}</td>
      <td>{{ r.amplitudes }}</td>
    </tr>
  </tbody>
</table>

## Waves · full capacity after the kernel

Kernel `{{ reading.waves.kernel[0] }}` · `{{ reading.waves.kernel[1] }}` · `{{ reading.waves.kernel[2] }}`. Count `{{ reading.waves.count }}`. Mounted `{{ reading.waves.mounted }}`. Will `{{ reading.waves.will }}`. Hardware any.

<table>
  <thead>
    <tr><th>Wave</th><th>Host</th><th>Door</th></tr>
  </thead>
  <tbody>
    <template v-for="w in reading.waves.waves" :key="w.n">
      <tr v-for="h in w.hosts" :key="h.host">
        <td>{{ w.n }}</td>
        <td><a :href="h.href">{{ h.host }}</a></td>
        <td><code>{{ h.path }}</code></td>
      </tr>
    </template>
  </tbody>
</table>

::: info JSON
`curl -sS https://unreal.uuidna.com/hardware` · HTML [https://hardware.uuidna.com/hardware](https://hardware.uuidna.com/hardware)
:::
