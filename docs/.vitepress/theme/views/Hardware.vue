<script setup lang="ts">
import { data } from '../../hologram.data.ts'

type Row = {
  lane: string
  name: string
  bits?: number
  infinite: boolean
  binds: boolean
  amplitudes: number
}
type Hardware = {
  record: Row[]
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
    <table>
      <caption>Dedicated record of every known hardware</caption>
      <thead>
        <tr>
          <th scope="col">Lane</th>
          <th scope="col">Name</th>
          <th scope="col">Bits</th>
          <th scope="col">Infinite</th>
          <th scope="col">Binds</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in reading.record" :key="`${r.lane}-${r.name}`">
          <td>{{ r.lane }}</td>
          <th scope="row"><code>{{ r.name }}</code></th>
          <td>{{ r.bits ?? '—' }}</td>
          <td>{{ r.infinite }}</td>
          <td>{{ r.binds }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
