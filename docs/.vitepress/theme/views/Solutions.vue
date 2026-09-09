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
type Wing = { file: string; href: string; quantum: boolean; theorems: { key: string; role: string; claim: string; prior: string }[] }
type Plane = { quantum: { file: string; href: string; amplitudes: number; faces: number; particle: number; stroke: number[]; merge: boolean; interact: boolean }; leads: Lead[]; lines: { face: number; door: number; bend: number; from: string; to: string; key: string; file: string; quantum: boolean; lean: string }[] }
type Habit = { ray: number; rung: string; heals: boolean; folded: boolean }
type Solutions = Plane & {
  derived: string
  traitors: string[]
  wings: Wing[]
  ratio: { theorems: number; axioms: number; per: number; rest: number }
  drift: { rows: number; explained: boolean; by: string }
  involute: boolean
  harmonic: { n: number; k: number; parity: number; codewords: number; space: number }
  habits: Habit[]
  cancer: { kind: string; person: boolean; forming: boolean }
  heading: string
  temperature: { morph: number }
  speed: { holds: boolean; from: string }
}

const solutions = data.readings['/solutions'] as Solutions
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
  <section class="qpu-card qpu-axiom-plane" aria-label="Harmonic solutions of proof and format">
    <p>
      Uuidna involutes error correction from Lean theorem/axiom ratios.
      Derived {{ solutions.derived }}. Traitors {{ solutions.traitors.length }}.
      Theorems {{ solutions.ratio.theorems }} / axioms {{ solutions.ratio.axioms }} = {{ solutions.ratio.per }} per, rest {{ solutions.ratio.rest }}.
      Drift rows {{ solutions.drift.rows }}. Explained {{ solutions.drift.explained }} by {{ solutions.drift.by }}.
      Cancer forming {{ solutions.cancer.forming }} ({{ solutions.cancer.kind }}, person {{ solutions.cancer.person }}).
      Fold habits {{ solutions.habits.length }}. Heading {{ solutions.heading }} t={{ solutions.temperature.morph }}.
      Speed from {{ solutions.speed.from }} holds {{ solutions.speed.holds }}.
    </p>
    <table>
      <caption>Self-healing fold habits. One ray each.</caption>
      <thead>
        <tr>
          <th scope="col">Ray</th>
          <th scope="col">Rung</th>
          <th scope="col">Folded</th>
          <th scope="col">Heals</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in solutions.habits" :key="row.ray">
          <th scope="row">{{ row.ray }}</th>
          <td><code>{{ row.rung }}</code></td>
          <td>{{ row.folded }}</td>
          <td>{{ row.heals }}</td>
        </tr>
      </tbody>
    </table>
    <table>
      <caption>Clear proof and format that explain drift</caption>
      <thead>
        <tr>
          <th scope="col">Format</th>
          <th scope="col">Proof</th>
          <th scope="col">Axiom</th>
          <th scope="col">Claim</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in solutions.leads" :key="row.key" :class="{ wants: row.quantum }">
          <td>{{ row.role }}</td>
          <th scope="row"><a :href="row.prior"><code>{{ row.key }}</code></a></th>
          <td><a :href="row.axiom.href"><code>{{ row.axiom.file }}</code></a></td>
          <td>{{ row.claim }}</td>
        </tr>
      </tbody>
    </table>
    <article v-for="row in solutions.wings" :key="row.file" class="qpu-axiom-wing" :class="{ wants: row.quantum }">
      <h2>
        <a :href="row.href">{{ row.file }}</a>
      </h2>
      <table>
        <caption>Theorem ratio that explains {{ row.file }}</caption>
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
