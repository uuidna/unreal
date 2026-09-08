<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { qpuUnrealTournamentOf } from '../../../src/tournament.ts'

const at = ref(0)
let raf = 0
const tick = (t: number) => {
  at.value = t
  raf = requestAnimationFrame(tick)
}
onMounted(() => { raf = requestAnimationFrame(tick) })
onUnmounted(() => { if (raf) cancelAnimationFrame(raf) })

const tourney = computed(() => qpuUnrealTournamentOf(at.value))
</script>

<template>
  <div class="qpu-tournament" data-kind="tournament">
    <p class="qpu-tournament-now">
      Round {{ tourney.k }} · {{ tourney.round.mode }} · {{ tourney.round.arena }} · match {{ tourney.match.seat }}
    </p>
    <ol class="qpu-tournament-ladder">
      <li
        v-for="r in tourney.ladder"
        :key="r.round"
        :class="{ on: r.round === tourney.k }"
      >
        {{ r.round }} {{ r.mode }} · {{ r.arena }}
      </li>
    </ol>
  </div>
</template>
