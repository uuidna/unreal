---
title: Hero · Open Graph
description: The homepage hero is the Open Graph image. 1200×630 BindingPoint pentagram.
outline: deep
---

# Hero · Open Graph

<script setup>
import { qpuOgOf } from '../src/og.ts'
const og = qpuOgOf()
const { svg: _svg, ...card } = og
</script>

The homepage hero **is** this card. Crawlers fetch `GET /og.svg`. Constructors return the same numbers.

<img :src="card.path" :alt="card.alt" :width="card.width" :height="card.height" />

| Field | Occupancy |
| --- | --- |
| Width | {{ card.width }} |
| Height | {{ card.height }} |
| Type | `{{ card.type }}` |
| Seat | `{{ card.seat }}` |
| Faces | {{ card.faces }} × {{ card.faces }} |
| Href | [`{{ card.href }}`]({{ card.href }}) |

::: info JSON
`curl -sS https://unreal.uuidna.com/og` · `curl -sS https://unreal.uuidna.com/og.svg`
:::
