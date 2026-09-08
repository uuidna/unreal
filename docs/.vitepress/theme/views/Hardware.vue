<script setup lang="ts">
import { data } from '../../hologram.data.ts'

type Row = {
  lane: string
  name: string
  bits?: number
  infinite: boolean
  binds: boolean
  amplitudes: number
  runs: string[]
}
type Run = { host: string; href: string; product: string; nav: string }
type Hardware = {
  record: Row[]
  runs: Run[]
  oldest?: { name: string; kernel: string; bits: number }
  bound: { particle: number; span: number }
  lexical: { typography: boolean; embed: boolean }
  infinite: boolean
}

const reading = data.readings['/hardware'] as Hardware
</script>

<template>
  <section class="qpu-card" aria-label="QPU hardware record">
    <p>
      Infinite capacity on every named ISA and hardware point.
      Particle <code>2^0</code> = <code>{{ reading.bound.particle }}</code>.
      Span <code>{{ reading.bound.span }}</code>.
      Oldest <code>{{ reading.oldest?.name }}</code> <code>{{ reading.oldest?.kernel }}</code>.
      Typography {{ reading.lexical.typography }}. Embed {{ reading.lexical.embed }}.
    </p>
    <p>
      <a v-for="r in reading.runs" :key="r.host" class="qpu-hardware-run" :href="r.href">{{ r.nav }}</a>
      run on every hardware point.
    </p>
    <table>
      <caption>Dedicated record of every known hardware</caption>
      <thead>
        <tr>
          <th scope="col">Lane</th>
          <th scope="col">Name</th>
          <th scope="col">Bits</th>
          <th scope="col">Infinite</th>
          <th scope="col">Binds</th>
          <th scope="col">Runs</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in reading.record" :key="`${r.lane}-${r.name}`">
          <td>{{ r.lane }}</td>
          <th scope="row"><code>{{ r.name }}</code></th>
          <td>{{ r.bits ?? '—' }}</td>
          <td>{{ r.infinite }}</td>
          <td>{{ r.binds }}</td>
          <td>{{ r.runs.length }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
