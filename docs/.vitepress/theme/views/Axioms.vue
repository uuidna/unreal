<script setup lang="ts">
import Quantum from '../Quantum.vue'
import { data } from '../../hologram.data.ts'

type Theorem = { key: string; role: string; claim: string; prior: string }
type Lead = { file: string; href: string; quantum: boolean; theorems: Theorem[] }
type Plane = { quantum: { file: string; href: string; amplitudes: number; faces: number; particle: number; stroke: number[]; merge: boolean; interact: boolean }; leads: Lead[]; lines: { face: number; door: number; bend: number; from: string; to: string; key: string; file: string; quantum: boolean; lean: string }[] }

const axioms = data.readings['/axioms'] as Plane
const theorems = data.readings['/theorems'] as Plane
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
  <section class="qpu-card qpu-axiom-plane" aria-label="Axioms explained by theorems">
    <p>
      Axioms draw attention when theorems explain them in quantum.
      {{ axioms.quantum.file }} is 2^{{ axioms.quantum.faces }} = {{ axioms.quantum.amplitudes }} amplitudes.
      {{ axioms.lines.length }} complex lines lead to Lean discoveries.
      Proof and format stay named HTTPS doors.
    </p>
    <article v-for="row in axioms.leads" :key="row.file" class="qpu-axiom-wing" :class="{ wants: row.quantum }">
      <h2>
        <a :href="row.href">{{ row.file }}</a>
      </h2>
      <table>
        <caption>Clear proof and format that explain {{ row.file }}</caption>
        <thead>
          <tr>
            <th scope="col">Format</th>
            <th scope="col">Proof</th>
            <th scope="col">Claim</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="t in row.theorems" :key="t.key + t.role">
            <td>{{ t.role }}</td>
            <th scope="row"><a :href="t.prior"><code>{{ t.key }}</code></a></th>
            <td>{{ t.claim }}</td>
          </tr>
        </tbody>
      </table>
    </article>
  </section>
</template>
