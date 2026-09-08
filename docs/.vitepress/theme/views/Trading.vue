<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { data } from '../../hologram.data.ts'

type Hue = {
  face: number
  plane: number
  point: string
  deg: number
  analog: number
  dims: number
  hsl: { h: number; s: number; l: number }
  xyz: { x: number; y: number; z: number }
}
type Strategy = { face: number; title: string; point: string; hue: Hue }
type Trading = {
  strategies: Strategy[]
  graph: { face: number; name: string; best: boolean; hue: Hue }[]
  rosettes: { inner: { rays: number[]; spin: number }; outer: { rays: number[]; spin: number } }
  profit: { max: boolean }
  heart: { plane: number; responds: boolean }
  timeframe: { smallest: number; liveMs: number; confirm: boolean }
  cycles: {
    sun: { rotor: string; glow: number; spin: number; hue: Hue }
    moon: { rotor: string; period: number; spin: number; hue: Hue }
    calendar: { seal: number[]; events: { face: number; kind: string; digit: number }[] }
  }
  hueStep: number
}

const reading = data.readings['/trading'] as Trading
const pin = ref<number | null>(null)
const caption = ref('')
const canvas = ref<HTMLCanvasElement | null>(null)
let raf = 0

const reduce = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const hslOf = (hue: Hue, a = 1) =>
  `hsl(${hue.hsl.h} ${hue.hsl.s}% ${hue.hsl.l}% / ${a})`

const apply = (face: number) => {
  pin.value = pin.value === face ? null : face
}

const paint = (ctx: CanvasRenderingContext2D, w: number, h: number, at: number) => {
  const k = pin.value ?? Math.floor(Math.max(0, at) / reading.timeframe.liveMs) % data.veFaces
  const applied = reading.strategies[k]!
  const hue = applied.hue
  ctx.fillStyle = `hsl(${hue.hsl.h} 22% 8% / 0.92)`
  ctx.fillRect(0, 0, w, h)
  const pad = Math.min(w, h) * 0.08
  const rot = at / 1800
  const scale = Math.min(w, h) * 0.22
  const cx = w * 0.32
  const cy = h * 0.42
  const project = (x: number, y: number, z: number) => {
    const xr = x * Math.cos(rot) - z * Math.sin(rot)
    const zr = x * Math.sin(rot) + z * Math.cos(rot)
    const yr = y * Math.cos(rot * applied.hue.analog * 2 + 1) - zr * Math.sin(rot / 2)
    return [cx + xr * scale * 2.2, cy + yr * scale * 2.2] as const
  }
  for (const s of reading.strategies) {
    const [x, y] = project(s.hue.xyz.x, s.hue.xyz.y, s.hue.xyz.z)
    const on = s.face === k
    ctx.fillStyle = hslOf(s.hue, on ? 0.95 : 0.35)
    ctx.beginPath()
    ctx.arc(x, y, on ? 7 : 3, 0, Math.PI * 2)
    ctx.fill()
  }
  const inner = reading.rosettes.inner
  const outer = reading.rosettes.outer
  const rx = w * 0.72
  const ry = h * 0.42
  const rr = Math.min(w, h) * 0.18
  const rayOf = (spin: number, i: number, rays: number[]) => {
    const ang = (rays[i]! / inner.rays.length) * Math.PI * 2 + spin * rot
    return [rx + Math.cos(ang) * rr, ry + Math.sin(ang) * rr] as const
  }
  ctx.strokeStyle = hslOf(hue, 0.7)
  ctx.lineWidth = 1.4
  ctx.beginPath()
  inner.rays.forEach((_, i) => {
    const [x, y] = rayOf(inner.spin, i, inner.rays)
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  })
  ctx.closePath()
  ctx.stroke()
  ctx.strokeStyle = hslOf(reading.strategies[(k + 1) % data.veFaces]!.hue, 0.55)
  ctx.beginPath()
  outer.rays.forEach((_, i) => {
    const [x, y] = rayOf(outer.spin, i, outer.rays)
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  })
  ctx.closePath()
  ctx.stroke()
  const sun = reading.cycles.sun
  const moon = reading.cycles.moon
  const [sx, sy] = project(sun.hue.xyz.x, sun.hue.xyz.y, sun.hue.xyz.z)
  ctx.fillStyle = hslOf(sun.hue, 0.9)
  ctx.beginPath()
  ctx.arc(sx, sy, 9, 0, Math.PI * 2)
  ctx.fill()
  const moonAng = rot * moon.spin + (k / moon.period) * Math.PI * 2
  const mx = rx + Math.cos(moonAng) * rr * 1.15
  const my = ry + Math.sin(moonAng) * rr * 1.15
  ctx.fillStyle = hslOf(moon.hue, 0.85)
  ctx.beginPath()
  ctx.arc(mx, my, 5, 0, Math.PI * 2)
  ctx.fill()
  const seal = reading.cycles.calendar.seal
  ctx.fillStyle = hslOf(hue, 0.45)
  seal.forEach((digit, i) => {
    const ang = (i / seal.length) * Math.PI * 2 + rot * 0.2
    const r = rr * (0.55 + digit / 18)
    ctx.beginPath()
    ctx.arc(rx + Math.cos(ang) * r, ry + Math.sin(ang) * r, 2, 0, Math.PI * 2)
    ctx.fill()
  })
  const waveY = h * 0.82
  const waveH = h * 0.1
  ctx.beginPath()
  for (let x = pad; x < w - pad; x++) {
    const u = (x - pad) / (w - pad * 2)
    const amp = hue.analog + 0.12
    const y = waveY + Math.sin(u * data.veFaces * Math.PI * 2 + rot * 2 + k) * waveH * amp
    if (x === pad) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.strokeStyle = hslOf(hue, 0.85)
  ctx.stroke()
  const heart = reading.heart.responds ? `heart ${reading.heart.plane}` : 'heart still'
  const profit = reading.profit.max ? 'max profit' : 'max pain'
  caption.value = `${applied.title} · hue ${hue.deg}° ${hue.point} · ${profit} · ${heart} · sun ${sun.rotor} · moon ${moon.period} · 2^0=${reading.timeframe.smallest}`
  if (typeof document !== 'undefined') {
    document.documentElement.style.setProperty('--qpu-face', String(k))
  }
}

const frame = (at: number) => {
  const el = canvas.value
  if (!el) return
  const ctx = el.getContext('2d')
  if (!ctx) return
  const dpr = window.devicePixelRatio || 1
  const w = el.clientWidth
  const h = el.clientHeight
  if (el.width !== Math.floor(w * dpr) || el.height !== Math.floor(h * dpr)) {
    el.width = Math.floor(w * dpr)
    el.height = Math.floor(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  paint(ctx, w, h, at)
}

const loop = (at: number) => {
  frame(at)
  if (!reduce()) raf = requestAnimationFrame(loop)
}

onMounted(() => {
  frame(performance.now())
  if (!reduce()) raf = requestAnimationFrame(loop)
})
onUnmounted(() => {
  if (raf) cancelAnimationFrame(raf)
})

const pinned = computed(() => pin.value)
</script>

<template>
  <section class="qpu-trading" aria-label="QPU trading analog">
    <canvas ref="canvas" class="qpu-trading-canvas" role="img" :aria-label="caption || 'QPU trading hue'" />
    <p class="qpu-trading-ticker" aria-live="polite">{{ caption }}</p>
    <div class="qpu-trading-strategies">
      <button
        v-for="s in reading.strategies"
        :key="s.face"
        type="button"
        class="qpu-trading-strategy"
        :style="{ '--qpu-strategy-h': `${s.hue.hsl.h}`, '--qpu-strategy-s': `${s.hue.hsl.s}%`, '--qpu-strategy-l': `${s.hue.hsl.l}%` }"
        :aria-pressed="pinned === s.face"
        @click="apply(s.face)"
      >
        {{ s.face }} {{ s.title }}
      </button>
    </div>
  </section>
</template>
