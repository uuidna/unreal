<script setup lang="ts">
import { computed, ref } from 'vue'
import { HANDLE_HEXBITS } from '../../../src/hologram.ts'
import { qpuLiveKOf } from '../../../src/live.ts'
import { qpuUnrealChessOf } from '../../../src/chess.ts'

const chess = qpuUnrealChessOf()
const files = chess.files
const ranks = chess.ranks.slice().reverse()
const want = ref('')
const tick = ref(0)
if (typeof window !== 'undefined') {
  const pulse = () => {
    tick.value = Date.now()
    requestAnimationFrame(pulse)
  }
  requestAnimationFrame(pulse)
}
const k = computed(() => qpuLiveKOf(tick.value))
const reach = computed(() => chess.reach[k.value] ?? chess.reach[0])
const byName = (name: string) => chess.squares.find((s) => s.name === name)

const rows = computed(() =>
  ranks.map((rank) =>
    files.map((file) => {
      const sq = byName(`${file}${rank}`)!
      return {
        ...sq,
        on: sq.name === reach.value || sq.name === want.value,
      }
    }),
  ),
)
</script>

<template>
  <div class="qpu-chess" role="img" :aria-label="`Unreal QPU Chess ${chess.board} squares, rook reach ${reach}`">
    <div v-for="(row, ri) in rows" :key="ranks[ri]" class="qpu-chess-rank">
      <button
        v-for="sq in row"
        :key="sq.name"
        type="button"
        class="qpu-chess-sq"
        :class="[sq.colour, { on: sq.on, unit: !!sq.unit }]"
        :title="`${sq.name} ${sq.kind ?? 'empty'} ${sq.colour}`"
        @click="want = sq.name"
      >
        <span class="qpu-chess-unit">{{ sq.glyph }}</span>
        <span class="qpu-chess-name">{{ sq.name }}</span>
      </button>
    </div>
    <p class="qpu-chess-caption">
      Rook {{ reach }} · plugin {{ chess.plugins[k]?.plugin }} · {{ HANDLE_HEXBITS }}×{{ HANDLE_HEXBITS }}
    </p>
  </div>
</template>
