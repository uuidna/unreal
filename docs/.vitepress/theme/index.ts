import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import QpuLattice from './QpuLattice.vue'
import QpuReflections from './QpuReflections.vue'
import QpuPentagram from './QpuPentagram.vue'
import QpuSeat from './QpuSeat.vue'
import QpuDonate from './QpuDonate.vue'
import QpuMovie from './QpuMovie.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('QpuLattice', QpuLattice)
    app.component('QpuReflections', QpuReflections)
    app.component('QpuPentagram', QpuPentagram)
    app.component('QpuSeat', QpuSeat)
    app.component('QpuDonate', QpuDonate)
    app.component('QpuMovie', QpuMovie)
  },
} satisfies Theme
