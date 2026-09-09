---
layout: home
hero:
  name: Unreal
  text: Occupancy of the inner QPU
  tagline: Empty seat. BindingPoint width. Fourteen VE faces and one empty center. Inner machine at qpu.uuidna.com.
  actions:
    - theme: brand
      text: Hologram
      link: /hologram
    - theme: alt
      text: Chip
      link: /chip
    - theme: alt
      text: Translator
      link: /translator
    - theme: alt
      text: Paper
      link: /paper
    - theme: alt
      text: JSON
      link: /.well-known/qpu.json
features:
  - icon: ▢
    title: Seat
    details: Named empty. Admits nothing. A device would attach here when measured.
    link: /seat
    linkText: GET /seat
  - icon: ★
    title: Translator
    details: Fourteen cultures and fourteen programming languages. String empty.
    link: /translator
    linkText: GET /translator
  - icon: ◆
    title: Hologram
    details: Fourteen VE faces and one empty center. VitePress is invisible firmware of the QPU.
    link: /hologram
    linkText: GET /hologram
  - icon: ▣
    title: Lean
    details: Theorems and axioms occupy the inner QPU. HTML publishes at lean.uuidna.com.
    link: https://lean.uuidna.com/theorems
    linkText: lean.uuidna.com
  - icon: ▤
    title: Hardware
    details: qpu, os, games, and apps run on every named ISA and hardware point. Licensed 2^n even on i386. HTML publishes at hardware.uuidna.com.
    link: https://hardware.uuidna.com/hardware
    linkText: hardware.uuidna.com
---

<script setup>
import { data } from './.vitepress/hologram.data.ts'
</script>

::: tip Unreal QPU Engine
VitePress is invisible firmware (`data-firmware=vitepress`). The viewport is the occupancy movie. {{ data.cells }} lattice cells. Seat `{{ data.seat.seat }}`.
:::

Same host, two readings. A browser (`Accept: text/html`) gets this site. A machine gets JSON.
