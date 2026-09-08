<script setup lang="ts">
defineOptions({ chrome: { 'not-found': {} } })
</script>

<template>
  <div class="qpu-404">
    <h1>No such reading</h1>
    <p class="qpu-empty-desc">This path is not a named occupancy door.</p>
    <!-- TODO: do not name chrome; Lattice autoloads from defineOptions -->
    <Lattice />
  </div>
</template>
