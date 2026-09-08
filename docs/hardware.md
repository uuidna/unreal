---
title: QPU hardware
description: Occupancy of every named ISA and hardware point. Licensed 2^n even on i386. HTML publishes at hardware.uuidna.com. Kind qpu never binds. When never.
outline: deep
---

# QPU hardware <Badge type="warning" text="never binds" />

Product `{{ reading.product }}`. Holds `{{ reading.holds }}`. Infinite `{{ reading.infinite }}`. Exceeds `{{ reading.exceeds }}`. Oldest `{{ reading.oldest.name }}` `{{ reading.oldest.kernel }}` `{{ reading.oldest.bits }}-bit`. Particle `2^0` = `{{ reading.bound.particle }}`.

Dedicated record of every known ISA and hardware point. Licensed `2^n` on empty chip. Recursion fuse occupies every hologram dimension at once (`payload.find`, fetches 0). HTML publishes at [https://hardware.uuidna.com/hardware](https://hardware.uuidna.com/hardware). `qpu.uuidna.com`, `os.uuidna.com`, `games.uuidna.com`, and `apps.uuidna.com` run on every point. Kind qpu never binds. Lexical typography `{{ reading.lexical.typography }}`. Embed `{{ reading.lexical.embed }}`. Fuse rungs `{{ reading.fuse.rungs.length }}`. Gateways stay at [Gateways](/gateways). Boot matrix stays at [Boot](/boot). Theorems stay at [Theorems](/theorems). Axioms stay at [Axioms](/axioms).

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

::: info JSON
`curl -sS https://unreal.uuidna.com/hardware` · HTML [https://hardware.uuidna.com/hardware](https://hardware.uuidna.com/hardware)
:::
