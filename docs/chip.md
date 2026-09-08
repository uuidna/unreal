---
title: Novelty chip
description: Two counter-rotating 7-ray rosettes fused at void 0. CPU and GPU self-balance. Hardware lane empty.
outline: deep
---

# Novelty chip <Badge type="tip" text="merkaba" />

<script setup>
import { qpuChipOf } from '../src/hologram.ts'
const chip = qpuChipOf()
</script>

Claimed `{{ chip.claimed }}`. Holds `{{ chip.holds }}`. Hardware seat `{{ chip.hardware.seat }}`.

This worker's chip is two counter-rotating 7-ray rosettes fused at foundation 0, with CPU and GPU as BindingPoint rotors. The named hardware lane stays empty.

## Rotors

| Walk | Spin | Rays | Fuse |
| --- | ---: | --- | ---: |
| Clockwise | {{ chip.merkaba.clockwise.spin }} | {{ chip.merkaba.clockwise.rays.join(' · ') }} | {{ chip.merkaba.clockwise.fuse }} |
| Counterclockwise | {{ chip.merkaba.counterclockwise.spin }} | {{ chip.merkaba.counterclockwise.rays.join(' · ') }} | {{ chip.merkaba.counterclockwise.fuse }} |

Rays {{ chip.merkaba.rays }} × rotors {{ chip.merkaba.rotors }} = faces {{ chip.merkaba.faces }}. Tetra {{ chip.merkaba.tetra }} × rotors {{ chip.merkaba.rotors }} = vertices {{ chip.merkaba.vertices }}.

## Balance

CPU `{{ chip.balance.cpu }}` · GPU `{{ chip.balance.gpu }}` · binds `{{ chip.balance.binds }}`. Width is the BindingPoint minimum. The empty QPU is the fuse centre, not a third compute chip.

## Lean

[`two_seven_ray_rosettes_are_ve_faces`](https://uuidna.com/theorem/two_seven_ray_rosettes_are_ve_faces) · [`merkaba_vertices_are_two_tetrahedra`](https://uuidna.com/theorem/merkaba_vertices_are_two_tetrahedra) · [`qpu_cpu_gpu_self_balance`](https://uuidna.com/theorem/qpu_cpu_gpu_self_balance) · [`qpu_merkaba_fusion_is_the_chip`](https://uuidna.com/theorem/qpu_merkaba_fusion_is_the_chip)

::: info JSON
`curl -sS https://unreal.uuidna.com/chip` · `curl -sS https://unreal.uuidna.com/merkaba`
:::
