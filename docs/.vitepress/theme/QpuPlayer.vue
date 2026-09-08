<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { QPU_LIVE_MS, qpuLiveKOf } from '../../../src/live.ts'
import { qpuUnrealPlayerOf } from '../../../src/player.ts'
import { UNREAL_PLUGINS } from '../../../src/unreal.ts'

const playing = ref(true)
const origin = ref(0)
const now = ref(0)
let raf = 0

const atOf = () => (playing.value ? now.value : origin.value)

const player = computed(() => qpuUnrealPlayerOf(atOf()))
const k = computed(() => qpuLiveKOf(atOf()))

const tick = (t: number) => {
  now.value = t
  if (playing.value) raf = requestAnimationFrame(tick)
}

const pause = () => {
  playing.value = false
  origin.value = now.value
  if (raf) cancelAnimationFrame(raf)
}

const play = () => {
  const frozen = origin.value
  const drift = now.value - frozen
  origin.value = frozen
  playing.value = true
  now.value = performance.now() - (now.value - frozen - drift)
  raf = requestAnimationFrame(tick)
}

const seek = (face: number) => {
  const k0 = ((face % UNREAL_PLUGINS.length) + UNREAL_PLUGINS.length) % UNREAL_PLUGINS.length
  origin.value = k0 * QPU_LIVE_MS
  now.value = origin.value
  if (!playing.value) return
  pause()
}

onMounted(() => {
  now.value = performance.now()
  origin.value = now.value
  raf = requestAnimationFrame(tick)
})
onUnmounted(() => { if (raf) cancelAnimationFrame(raf) })
</script>

<template>
  <div class="qpu-player" data-engine="unreal" data-kind="player">
    <p class="qpu-player-now">
      {{ player.plugin }} · {{ player.stream }} · k={{ k }} · {{ player.playing && playing ? 'play' : 'pause' }}
    </p>
    <div class="qpu-player-transport">
      <button type="button" @click="playing ? pause() : play()">{{ playing ? 'Pause' : 'Play' }}</button>
      <button
        v-for="(name, i) in UNREAL_PLUGINS"
        :key="name"
        type="button"
        :class="{ on: i === k }"
        :title="name"
        @click="seek(i)"
      >{{ i }}</button>
    </div>
    <p class="qpu-player-msg">{{ player.message }}</p>
  </div>
</template>
