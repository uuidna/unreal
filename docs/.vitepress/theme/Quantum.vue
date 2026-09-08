<script setup lang="ts">
import { computed } from 'vue'

type Line = {
  face: number
  door: number
  bend: number
  from: string
  to: string
  key: string
  file: string
  quantum: boolean
  lean: string
}
type Lead = {
  key?: string
  file: string
  href?: string
  claim?: string
  quantum: boolean
  axiom?: { file: string; href: string }
  theorems?: { key: string; claim: string; prior: string }[]
  prior?: string
}
type Plane = {
  quantum: { file: string; href: string; amplitudes: number; particle: number; faces: number; stroke: number[]; merge: boolean; interact: boolean }
  lines: Line[]
  leads: Lead[]
}

const props = defineProps<{
  axioms: Plane
  theorems: Plane
  runs: { host: string; href: string; product: string }[]
  starPts: readonly (readonly [number, number])[]
  starStroke: readonly number[]
  veFaces: number
  hueStep: number
}>()

const pts = computed(() => props.starPts)
const pent = computed(() => [...props.starStroke, 0].map((i) => pts.value[i]!.join(',')).join(' '))

const polar = (i: number, n: number, r: number, cx = 120, cy = 120) => {
  const a = ((i / n) * Math.PI * 2) - Math.PI / 2
  return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const
}

const axiomNodes = computed(() =>
  props.axioms.leads.map((row, i) => {
    const [x, y] = polar(i, Math.max(props.axioms.leads.length, 1), 42)
    return { ...row, x, y, href: row.href ?? props.axioms.quantum.href }
  }),
)

const theoremNodes = computed(() =>
  props.theorems.leads.map((row, i) => {
    const [x, y] = polar(i, Math.max(props.theorems.leads.length, 1), 88)
    return { ...row, x, y, href: row.prior ?? props.theorems.quantum.href }
  }),
)

const curves = computed(() => {
  const axiomsByFile = new Map(axiomNodes.value.map((n) => [n.file, n]))
  const theoremsByKey = new Map(theoremNodes.value.map((n) => [n.key, n]))
  return props.axioms.lines.map((line, i) => {
    const from = axiomsByFile.get(line.file)
    const to = theoremsByKey.get(line.key)
    const [mx, my] = polar(line.face + line.bend, props.veFaces, 64)
    const x1 = from?.x ?? 120
    const y1 = from?.y ?? 120
    const x2 = to?.x ?? mx
    const y2 = to?.y ?? my
    return {
      ...line,
      d: `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`,
      hue: line.face * props.hueStep,
      i,
    }
  })
})

const runNodes = computed(() =>
  props.runs.map((r, i) => {
    const p = pts.value[i % pts.value.length]!
    return { ...r, x: p[0], y: p[1] }
  }),
)
</script>

<template>
  <section class="qpu-quantum" aria-label="Quantum harmonic: axioms, theorems, and hardware merge">
    <svg class="qpu-quantum-svg" viewBox="0 0 240 240" role="img" aria-label="Complex lines lead to Lean discoveries">
      <g transform="translate(60 60)">
        <polygon class="qpu-quantum-star" :points="pent" fill="none" />
        <a
          v-for="r in runNodes"
          :key="r.host"
          class="qpu-quantum-run"
          :href="r.href"
        >
          <title>{{ r.product }} {{ r.host }}</title>
          <circle :cx="r.x" :cy="r.y" r="3.5" />
        </a>
      </g>
      <a
        v-for="line in curves"
        :key="`${line.file}-${line.key}-${line.i}`"
        class="qpu-quantum-line"
        :class="{ wants: line.quantum }"
        :href="line.to"
        :style="{ '--qpu-line-h': `${line.hue}` }"
      >
        <title>{{ line.file }} → {{ line.key }}</title>
        <path :d="line.d" fill="none" />
      </a>
      <a
        v-for="n in axiomNodes"
        :key="'a-' + n.file"
        class="qpu-quantum-axiom"
        :class="{ wants: n.quantum }"
        :href="n.href"
      >
        <title>{{ n.file }}</title>
        <circle :cx="n.x" :cy="n.y" :r="n.quantum ? 7 : 4" />
      </a>
      <a
        v-for="n in theoremNodes"
        :key="'t-' + n.key"
        class="qpu-quantum-theorem"
        :class="{ wants: n.quantum }"
        :href="n.href"
      >
        <title>{{ n.key }}</title>
        <circle :cx="n.x" :cy="n.y" :r="n.quantum ? 5 : 2.5" />
      </a>
      <a class="qpu-quantum-core wants" :href="axioms.quantum.href">
        <title>{{ axioms.quantum.file }}</title>
        <circle cx="120" cy="120" r="10" />
      </a>
    </svg>
    <p class="qpu-quantum-ticker">
      {{ axioms.quantum.file }} · 2^{{ axioms.quantum.faces }}={{ axioms.quantum.amplitudes }} ·
      {{ axioms.lines.length }} axiom lines · {{ theorems.lines.length }} theorem lines ·
      {{ runs.length }} hosts on every hardware point
    </p>
  </section>
</template>
