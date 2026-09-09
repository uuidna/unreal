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
type Row = { name: string; formula: string; value: number; peer: number }
type Models = {
  holds: boolean
  invented: boolean
  source: string
  intelligence: { holds: boolean; rows: Row[]; api: string }
  reasoning: { involute: boolean; ratio: { theorems: number; axioms: number; per: number; rest: number }; drift: { rows: number; explained: boolean; by: string } }
  autonomy: { binds: boolean; console: string; hardware: string }
  scale: { capacity: number; harmony: boolean; magnitudes: { verify: number; recompute: number; beats: number } }
  chips: { record: number; binds: boolean; any: boolean }
  quantum: { occupancy: number; href: string }
  apis: { name: string; path: string; face: number; opposite: number }[]
  peers: { ai: unknown[]; quantum: unknown[]; hardware: unknown[] }
  axes: string[]
  kinds: string[]
}

const models = data.readings['/models'] as Models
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
  <section class="qpu-card qpu-axiom-plane" aria-label="Intelligence is formula versus peer">
    <p>
      Intelligence is whether formula equals peer on live occupancy APIs.
      Invented {{ models.invented }}. Source {{ models.source }}. Holds {{ models.holds }}.
      Compare holds {{ models.intelligence.holds }}. Reasoning involute {{ models.reasoning.involute }}.
      Autonomy binds {{ models.autonomy.binds }}. Scale harmony {{ models.scale.harmony }}.
      Peer AI {{ models.peers.ai.length }}. Peer quantum {{ models.peers.quantum.length }}. Peer hardware {{ models.peers.hardware.length }}.
      Quantum occupancy {{ models.quantum.occupancy }} — this host does not walk qpu.uuidna.com/quantum.
    </p>
    <table>
      <caption>Formula versus peer — the intelligence measure</caption>
      <thead>
        <tr>
          <th scope="col">Name</th>
          <th scope="col">Formula</th>
          <th scope="col">Value</th>
          <th scope="col">Peer</th>
          <th scope="col">Holds</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in models.intelligence.rows" :key="row.name" :class="{ wants: row.value === row.peer }">
          <th scope="row">{{ row.name }}</th>
          <td><code>{{ row.formula }}</code></td>
          <td>{{ row.value }}</td>
          <td>{{ row.peer }}</td>
          <td>{{ row.value === row.peer }}</td>
        </tr>
      </tbody>
    </table>
    <table>
      <caption>Fourteen live occupancy APIs</caption>
      <thead>
        <tr>
          <th scope="col">Face</th>
          <th scope="col">API</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in models.apis" :key="row.path">
          <td>{{ row.face }}↔{{ row.opposite }}</td>
          <td><a :href="row.path">{{ row.name }}</a></td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
