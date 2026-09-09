<script setup lang="ts">
import { data } from '../../hologram.data.ts'

type Intruders = {
  holds: boolean
  clean: boolean
  forming: boolean
  person: boolean
  named: { kind: string; detail: string }[]
  page: { admitted: number; foreign: number; holds: boolean }
}

const i = data.readings['/intruders'] as Intruders
</script>

<template>
  <section class="qpu-card qpu-axiom-plane" aria-label="Hexbit page detector">
    <p>
      Clean {{ i.clean }}. Forming {{ i.forming }}. Person {{ i.person }}.
      Admitted {{ i.page.admitted }}. Foreign {{ i.page.foreign }}. Named {{ i.named.length }}.
      Holds {{ i.holds }}.
    </p>
  </section>
</template>
