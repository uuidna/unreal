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
type Face = { name: string; glue?: string; hex?: string; latex?: string; key?: string; face: number; opposite: number }
type Tile = { name: string; slug: string; href: string }
type Plane = {
  derived: string
  traitors: string[]
  faces: Face[]
  census: Tile[]
  quantum: { file: string; href: string; amplitudes: number; faces: number; particle: number; stroke: number[]; merge: boolean; interact: boolean }
  leads: Lead[]
  lines: { face: number; door: number; bend: number; from: string; to: string; key: string; file: string; quantum: boolean; lean: string }[]
}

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
  <section class="qpu-card qpu-axiom-plane" aria-label="Lean theorems this occupancy cites">
    <p>
      Occupancy of Lean theorems. Derived {{ theorems.derived }}. Traitors {{ theorems.traitors.length }}.
      Fourteen faces are sealed uuidna keys. Census tiles stay on uuidna.com. Mint empty.
      This occupancy does not mint keys.
    </p>
    <table>
      <caption>Fourteen Lean theorem faces</caption>
      <thead>
        <tr>
          <th scope="col">Face</th>
          <th scope="col">Name</th>
          <th scope="col">Hex</th>
          <th scope="col">LaTeX</th>
          <th scope="col">Key</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="f in theorems.faces" :key="f.hex ?? f.name">
          <td>{{ f.face }}↔{{ f.opposite }}</td>
          <th scope="row">{{ f.name }}</th>
          <td><code>{{ f.hex }}</code></td>
          <td><code>{{ f.latex }}</code></td>
          <td><code>{{ f.key }}</code></td>
        </tr>
      </tbody>
    </table>
    <table>
      <caption>Lean register — every sealed claim</caption>
      <thead>
        <tr>
          <th scope="col">Role</th>
          <th scope="col">Key</th>
          <th scope="col">Axiom</th>
          <th scope="col">Claim</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in theorems.leads" :key="row.key" :class="{ wants: row.quantum }">
          <td>{{ row.role }}</td>
          <th scope="row"><a :href="row.prior"><code>{{ row.key }}</code></a></th>
          <td><a :href="row.axiom.href"><code>{{ row.axiom.file }}</code></a></td>
          <td>{{ row.claim }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
