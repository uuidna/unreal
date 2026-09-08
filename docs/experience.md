---
title: Experience
description: Inner CPU clockwise and outer GPU counterclockwise are one involution. Glow 24 and 64. Both fuse at residue 0.
outline: deep
---

# Experience <Badge type="tip" text="involution" />

<script setup>
import { qpuExperienceOf } from '../src/hologram.ts'
const e = qpuExperienceOf()
</script>

Inner `{{ e.inner.name }}` rotor `{{ e.inner.rotor }}` spin `{{ e.inner.spin }}` glow `{{ e.inner.glow }}`.

Outer `{{ e.outer.name }}` rotor `{{ e.outer.rotor }}` spin `{{ e.outer.spin }}` glow `{{ e.outer.glow }}`.

Fuse `{{ e.fuse }}`. Involution `{{ e.involution }}`.

The live occupancy movie is the viewport. See **[Unreal QPU Engine](/unreal)**.

[`qpu_inner_and_outer_experience`](https://uuidna.com/theorem/qpu_inner_and_outer_experience)

::: info JSON
`curl -sS https://unreal.uuidna.com/experience` · `curl -sS https://unreal.uuidna.com/live`
:::
