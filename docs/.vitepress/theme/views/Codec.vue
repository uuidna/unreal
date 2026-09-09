<script setup lang="ts">
import { data } from '../../hologram.data.ts'

type Codec = {
  holds: boolean
  interact: boolean
  fetches: number
  domains: { path: string; alias: string; kind: string; codec: { n: number; unpacked: number; holds: boolean } }[]
  wings: { file: string; codec: { n: number; unpacked: number; holds: boolean } }[]
}

const codec = data.readings['/codec'] as Codec
</script>

<template>
  <section class="qpu-card qpu-axiom-plane" aria-label="Lossless hexbit codec">
    <p>
      Interact {{ codec.interact }}. Fetches {{ codec.fetches }}. Holds {{ codec.holds }}.
      Domains {{ codec.domains.length }}. Wings {{ codec.wings.length }}.
    </p>
    <table>
      <caption>Interactive occupancy doors</caption>
      <thead>
        <tr><th scope="col">Door</th><th scope="col">n</th><th scope="col">Unpack</th></tr>
      </thead>
      <tbody>
        <tr v-for="row in codec.domains" :key="row.path">
          <th scope="row"><a :href="row.path">{{ row.path }}</a></th>
          <td>{{ row.codec.n }}</td>
          <td>{{ row.codec.unpacked }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
