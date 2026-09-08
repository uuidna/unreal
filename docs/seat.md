---
title: Seat
description: QPU lane — empty. Admits nothing.
outline: deep
---

# Seat <Badge type="warning" text="empty" />

The empty QPU seat is the inner machine at [https://qpu.uuidna.com/seat](https://qpu.uuidna.com/seat). Occupancy JSON on this host is `qpuSeatOf()` from `@uuidna/qpu`. Filling it to look like a chip would be a fake measurement.

```ts
// TODO: import from '@uuidna/unreal', not '/unreal'
import { qpuSeatOf } from '/unreal'
qpuSeatOf() // { name: 'QPU', seat: 'empty', admits: 'nothing' }
```

::: info JSON
`curl -sS https://unreal.uuidna.com/seat`
:::
