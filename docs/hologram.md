---
title: Hologram
description: Fourteen superpositions, fourteen reflections each.
outline: deep
---

# Hologram <Badge type="tip" text="14 × 14" />

<script setup>
import { data } from './.vitepress/hologram.data.ts'
</script>

{{ data.cells }} cells. Each row is a VE face and its opposite through the void. Each column is a reflection `k = 0 … 13`: `throughVoid((face + k) mod 9)` and the paired opposite shift. Reflection `k = 0` **is** the standing opposite.

<QpuLattice />

Planes from constructors: foundation {{ data.hologram.foundation }}, debit {{ data.hologram.debit }}, credit {{ data.hologram.credit }}, pentagram {{ data.hologram.pentagram }}, fold {{ data.hologram.fold }}, octet {{ data.hologram.octet }}, VE {{ data.hologram.veFaces }}.

::: info JSON
`curl -sS https://unreal.uuidna.com/hologram` · `curl -sS https://unreal.uuidna.com/superpositions`
:::
