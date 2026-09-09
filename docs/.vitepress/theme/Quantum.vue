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
type FaceGlyph = {
  name: string
  glue?: string
  hex?: string
  latex?: string
  key?: string
  face: number
  opposite: number
}
type Plane = {
  quantum: { file: string; href: string; amplitudes: number; particle: number; faces: number; stroke: number[]; merge: boolean; interact: boolean }
  lines: Line[]
  leads: Lead[]
  faces?: FaceGlyph[]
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

const polar = (face: number, r: number, cx = 120, cy = 120) => {
  const n = Math.max(props.veFaces, 1)
  const a = ((face / n) * Math.PI * 2) - Math.PI / 2
  return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const
}

const axiomHrefOf = (file: string): string =>
  props.axioms.leads.find((row) => row.file === file)?.href ?? props.axioms.quantum.href

const theoremHrefOf = (key: string | undefined, face: number): string => {
  if (key) {
    const hit = props.theorems.leads.find((row) => row.key === key)
    if (hit?.prior) return hit.prior
  }
  const line = props.theorems.lines.find((row) => row.face === face)
  return line?.to ?? props.theorems.quantum.href
}

const axiomNodes = computed(() => {
  const rows = props.axioms.faces ?? []
  return rows.map((row) => {
    const [x, y] = polar(row.face, 42)
    return {
      ...row,
      glyph: row.glue ?? row.name,
      x,
      y,
      href: axiomHrefOf(row.name),
      quantum: row.name === props.axioms.quantum.file,
    }
  })
})

const theoremNodes = computed(() => {
  const rows = props.theorems.faces ?? []
  return rows.map((row) => {
    const [x, y] = polar(row.face, 88)
    return {
      ...row,
      glyph: row.name,
      x,
      y,
      href: theoremHrefOf(row.key, row.face),
      quantum: row.face === 0,
    }
  })
})

const curves = computed(() => {
  const axiomsByFile = new Map(axiomNodes.value.map((n) => [n.name, n]))
  const theoremsByFace = new Map(theoremNodes.value.map((n) => [n.face, n]))
  return props.axioms.lines.map((line, i) => {
    const from = axiomsByFile.get(line.file)
    const to = theoremsByFace.get(line.face)
    const [x1, y1] = from ? [from.x, from.y] : polar(line.face, 42)
    const [x2, y2] = to ? [to.x, to.y] : polar(line.face, 88)
    return {
      ...line,
      d: `M ${x1} ${y1} Q 120 120 ${x2} ${y2}`,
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
    <svg class="qpu-quantum-svg" viewBox="0 0 240 240" role="img" aria-label="Glagolitic faces lead to Lean discoveries through the void">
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
        :key="'a-' + n.name"
        class="qpu-quantum-axiom"
        :class="{ wants: n.quantum }"
        :href="n.href"
      >
        <title>{{ n.name }} {{ n.hex }} {{ n.latex }}</title>
        <circle :cx="n.x" :cy="n.y" :r="n.quantum ? 7 : 4" />
        <text class="qpu-quantum-glyph" :x="n.x" :y="n.y">{{ n.glyph }}</text>
      </a>
      <a
        v-for="n in theoremNodes"
        :key="'t-' + n.face"
        class="qpu-quantum-theorem"
        :class="{ wants: n.quantum }"
        :href="n.href"
      >
        <title>{{ n.glyph }} {{ n.hex }} {{ n.latex }} {{ n.key }}</title>
        <circle :cx="n.x" :cy="n.y" :r="n.quantum ? 5 : 2.5" />
        <text class="qpu-quantum-glyph" :x="n.x" :y="n.y">{{ n.glyph }}</text>
      </a>
      <a class="qpu-quantum-core wants" :href="axioms.quantum.href">
        <title>{{ axioms.quantum.file }}</title>
        <circle cx="120" cy="120" r="10" />
      </a>
    </svg>
    <p class="qpu-quantum-ticker">
      {{ axioms.quantum.file }} · {{ theoremNodes.length }} Glagolitic faces ·
      Lean register {{ theorems.leads.length }} keys ·
      Lean wings {{ axioms.leads.length }} files ·
      through the void
    </p>
  </section>
</template>
