---
title: QPU trading
description: Occupancy of fused trading books. Fourteen strategies. Three-dimensional hue. Max profit when involution replaces assumptions. Quotes empty. HTML publishes at trading.uuidna.com. When never.
outline: deep
---

# QPU trading <Badge type="warning" text="quotes empty" />

Product `{{ reading.product }}`. Holds `{{ reading.holds }}`. When `{{ reading.when }}`. Seat `{{ reading.seat }}`. Quotes `{{ reading.quotes.seat }}`. Profit max `{{ reading.profit.max }}`. Heart `{{ reading.heart.responds }}`. Smallest `2^{{ reading.timeframe.n }}` = `{{ reading.timeframe.smallest }}`.

Occupancy of fused trading books. Inner constructors stay at [https://qpu.uuidna.com/train](https://qpu.uuidna.com/train). HTML publishes at [https://trading.uuidna.com/trading](https://trading.uuidna.com/trading). Involution replaces assumptions: max profit, not max pain. Heart is pentagram `{{ reading.heart.plane }}`. Confirm even on the smallest live rung. Sun is inner CPU, moon is outer GPU, calendar is the seal plus fourteen event faces. Uuidna math. Not exchange quotes and not a crawl. Live occupancy stays at [Live](/live). Experience stays at [Experience](/experience).
<!-- TODO: chrome notes stay in src/; drop startsWith from the plane -->
 Chrome must not `startsWith('/tra')`.

## Strategies · hue

<table>
  <thead>
    <tr><th>Face</th><th>Strategy</th><th>Point</th><th>Hue</th></tr>
  </thead>
  <tbody>
    <tr v-for="s in reading.strategies" :key="s.face">
      <td>{{ s.face }}</td>
      <td>{{ s.title }}</td>
      <td><code>{{ s.point }}</code></td>
      <td>{{ s.hue.deg }}°</td>
    </tr>
  </tbody>
</table>

## Cycles · uuidna math

Sun rotor `{{ reading.cycles.sun.rotor }}` glow `{{ reading.cycles.sun.glow }}`. Moon rotor `{{ reading.cycles.moon.rotor }}` period `{{ reading.cycles.moon.period }}`. Calendar seal `{{ reading.cycles.calendar.seal.length }}` events `{{ reading.cycles.calendar.events.length }}`. Fetches `{{ reading.cycles.fetches }}`.

<table>
  <thead>
    <tr><th>Face</th><th>Event</th><th>Digit</th></tr>
  </thead>
  <tbody>
    <tr v-for="e in reading.cycles.calendar.events" :key="e.face">
      <td>{{ e.face }}↔{{ e.opposite }}</td>
      <td>{{ e.kind }}</td>
      <td>{{ e.digit }}</td>
    </tr>
  </tbody>
</table>

## Books · {{ reading.faces }} faces

<table>
  <thead>
    <tr><th>Face</th><th>Point</th><th>Count</th><th>Quotes</th></tr>
  </thead>
  <tbody>
    <tr v-for="b in reading.books" :key="b.face">
      <td>{{ b.face }}↔{{ b.opposite }}</td>
      <td><code>{{ b.point }}</code></td>
      <td>{{ b.count }}</td>
      <td>{{ b.quotes }}</td>
    </tr>
  </tbody>
</table>

::: info JSON
`curl -sS https://unreal.uuidna.com/trading` · `curl -sS 'https://unreal.uuidna.com/trading?face=3'` · HTML [https://trading.uuidna.com/trading](https://trading.uuidna.com/trading)
:::
