<script setup lang="ts">
import Quantum from '../Quantum.vue'
import { data } from '../../hologram.data.ts'

type Lead = {
  key: string
  role: string
  claim: string
  file: string
  quantum: boolean
  prior: string
  axiom: { file: string; href: string }
}
type Plane = { quantum: { file: string; href: string; amplitudes: number; faces: number; particle: number; stroke: number[]; merge: boolean; interact: boolean }; leads: Lead[]; lines: { face: number; door: number; bend: number; from: string; to: string; key: string; file: string; quantum: boolean; lean: string }[] }

const standing = data.readings['/standing'] as Plane
const theorems = data.readings['/theorems'] as Plane
const axioms = data.readings['/axioms'] as Plane
const hardware = data.readings['/hardware'] as { runs: { host: string; href: string; product: string }[] }
</script>

<template>
  <Quantum
    :axioms="axioms"
    :theorems="theorems"
    :runs="hardware.runs"
    :star-pts="data.starPts"
    :star-stroke="data.starStroke"
    :ve-faces="data.veFaces"
    :hue-step="data.hueStep"
  />
  <section class="qpu-card qpu-axiom-plane" aria-label="Standing census of proof and format">
    <p>
      Standing census draws attention when proof and format stay named HTTPS.
      {{ standing.quantum.file }} is 2^{{ standing.quantum.faces }} = {{ standing.quantum.amplitudes }} amplitudes.
      {{ standing.lines.length }} occupancy lines merge with {{ standing.leads.length }} census claims.
    </p>
    <table>
      <caption>Clear proof and format for each Lean key this occupancy cites</caption>
      <thead>
        <tr>
          <th scope="col">Format</th>
          <th scope="col">Proof</th>
          <th scope="col">Axiom</th>
          <th scope="col">Claim</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in standing.leads" :key="row.key" :class="{ wants: row.quantum }">
          <td>{{ row.role }}</td>
          <th scope="row"><a :href="row.prior"><code>{{ row.key }}</code></a></th>
          <td><a :href="row.axiom.href"><code>{{ row.axiom.file }}</code></a></td>
          <td>{{ row.claim }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
