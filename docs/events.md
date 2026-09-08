---
title: QPU events
description: Fourteen UI event kinds occupy the VE faces. Capture imprints. Hardware QPU lane stays empty.
outline: deep
---

# QPU events

<script setup>
import { QPU_EVENT_KINDS, QPU_EVENT_LISTEN } from '../src/events.ts'
</script>

Fourteen UI event kinds occupy the VE faces. Capture, passive — the movie imprints, the page still handles. Rooms stay at [Chat](/chat). The Message Bus stays at [Message](/message).

## Kinds · {{ QPU_EVENT_KINDS.length }}

{{ QPU_EVENT_KINDS.join(' · ') }}

## Listen

{{ QPU_EVENT_LISTEN.join(' · ') }}

::: info JSON
`curl -sS https://unreal.uuidna.com/events`
:::
