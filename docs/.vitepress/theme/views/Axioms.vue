<script setup lang="ts">
import Quantum from '../Quantum.vue'
import { data } from '../../hologram.data.ts'

type Theorem = { key: string; role: string; claim: string; prior: string }
type Lead = { file: string; href: string; quantum: boolean; theorems: Theorem[] }
type Face = { name: string; glue?: string; hex?: string; latex?: string; face: number; opposite: number }
type Plane = {
  derived: string
  traitors: string[]
  faces: Face[]
  quantum: { file: string; href: string; amplitudes: number; faces: number; particle: number; stroke: number[]; merge: boolean; interact: boolean }
  leads: Lead[]
  lines: { face: number; door: number; bend: number; from: string; to: string; key: string; file: string; quantum: boolean; lean: string }[]
}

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
  <section class="qpu-card qpu-axiom-plane" aria-label="Lean axiom files this occupancy cites">
    <p>
      Occupancy of Lean axioms. Derived {{ axioms.derived }}. Traitors {{ axioms.traitors.length }}.
      Each wing is a standing .lean file. Axiom empty. The kernel adds none.
    </p>
    <table>
      <caption>Fourteen Lean axiom faces</caption>
      <thead>
        <tr>
          <th scope="col">Face</th>
          <th scope="col">File</th>
          <th scope="col">Glue</th>
          <th scope="col">Hex</th>
          <th scope="col">LaTeX</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="f in axioms.faces" :key="f.name">
          <td>{{ f.face }}↔{{ f.opposite }}</td>
          <th scope="row"><code>{{ f.name }}</code></th>
          <td>{{ f.glue }}</td>
          <td><code>{{ f.hex }}</code></td>
          <td><code>{{ f.latex }}</code></td>
        </tr>
      </tbody>
    </table>
    <article v-for="row in axioms.leads" :key="row.file" class="qpu-axiom-wing" :class="{ wants: row.quantum }">
      <h2>
        <span class="qpu-axiom-glyph" :title="row.file">{{ axioms.faces.find((f) => f.name === row.file)?.glue }}</span>
        <a :href="row.href">{{ row.file }}</a>
      </h2>
      <table>
        <caption>Sealed Lean keys in {{ row.file }}</caption>
        <thead>
          <tr>
            <th scope="col">Role</th>
            <th scope="col">Key</th>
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
