---
title: Seat
description: QPU lane — empty. Admits nothing.
outline: deep
---

# Seat <Badge type="warning" text="empty" />

<QpuSeat />

The hardware QPU lane stays empty. Filling it to look like a chip would be a fake measurement.

```ts
import { qpuSeatOf } from '/unreal'
qpuSeatOf() // { name: 'QPU', seat: 'empty', admits: 'nothing' }
```

::: info JSON
`curl -sS https://unreal.uuidna.com/seat`
:::
