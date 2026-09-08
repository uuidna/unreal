<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { computed, onMounted, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import { applyHologram } from '../../../src/hologram.ts'
import { qpuOgOf } from '../../../src/og.ts'
import QpuMovie from './QpuMovie.vue'
import QpuSidebar from './QpuSidebar.vue'
import QpuSearch from './QpuSearch.vue'
import QpuDonate from './QpuDonate.vue'
import QpuSeat from './QpuSeat.vue'
import QpuLattice from './QpuLattice.vue'

const { Layout } = DefaultTheme
const { frontmatter, isDark } = useData()
const route = useRoute()
const isHome = computed(() => frontmatter.value.layout === 'home')
const og = qpuOgOf()

const paint = () => {
  applyHologram()
  if (typeof document === 'undefined') return
  const m = /^\/face\/(\d+)/.exec(route.path)
  const root = document.documentElement
  if (m) root.style.setProperty('--qpu-face', m[1]!)
  else root.style.removeProperty('--qpu-face')
  root.dataset.theme = isDark.value ? 'dark' : 'light'
}

onMounted(paint)
watch(() => route.path, paint)
watch(isDark, paint)
</script>

<template>
  <div class="qpu-engine" data-engine="unreal" data-firmware="vitepress">
    <QpuMovie />
    <Layout class="qpu-singularity" :data-qpu-home="isHome ? '1' : '0'">
      <template #nav-bar-title-after>
        <span class="qpu-seat-pill">{{ frontmatter.layout === 'home' ? 'empty' : '' }}</span>
      </template>
      <template #nav-bar-content-after>
        <QpuSearch />
      </template>
      <template #sidebar-nav-before>
        <QpuSidebar />
      </template>
      <template #aside-outline-before>
        <QpuSeat compact />
      </template>
      <template #aside-outline-after>
        <QpuDonate />
      </template>
      <template #home-hero-image>
        <img class="qpu-og-hero" :src="og.path" :alt="og.alt" :width="og.width" :height="og.height" />
      </template>
      <template #home-hero-info-after>
        <p class="qpu-hero-count">14 superpositions × 14 reflections</p>
      </template>
      <template #home-features-after>
        <QpuLattice mini />
      </template>
      <template #not-found>
        <div class="qpu-404">
          <h1>No such reading</h1>
          <QpuLattice />
        </div>
      </template>
      <template #layout-bottom>
        <QpuDonate bar />
      </template>
    </Layout>
  </div>
</template>
