---
title: Unreal translator
description: Fourteen localization cultures and fourteen programming languages occupy VE faces. String empty. Hardware QPU lane stays empty.
outline: deep
---

# Unreal translator <Badge type="warning" text="string empty" />

Product `{{ reading.product }}`. Holds `{{ reading.holds }}`. Seat `{{ reading.seat }}`. Culture `{{ reading.culture.seat }}`. Language `{{ reading.language.seat }}`. String `{{ reading.string.seat }}`.

Occupancy of locales and every programming language. Not a live compile and not a translated string.
<!-- TODO: chrome notes stay in src/; drop startsWith from the plane -->
 Chrome must not `startsWith('/lo')`.

## Cultures · {{ reading.faces }} faces

<table>
  <thead>
    <tr><th>Face</th><th>Culture</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in reading.cultures" :key="'c-' + c.face">
      <td>{{ c.face }}↔{{ c.opposite }}</td>
      <td>{{ c.name }}</td>
    </tr>
  </tbody>
</table>

## Languages · {{ reading.faces }} programming languages

<table>
  <thead>
    <tr><th>Face</th><th>Language</th></tr>
  </thead>
  <tbody>
    <tr v-for="l in reading.languages" :key="'l-' + l.face">
      <td>{{ l.face }}↔{{ l.opposite }}</td>
      <td>{{ l.name }}</td>
    </tr>
  </tbody>
</table>

## Census · {{ reading.handle }} uuidna.com theorems

<table>
  <thead>
    <tr><th>Tile</th><th>Theorem</th></tr>
  </thead>
  <tbody>
    <tr v-for="c in reading.census" :key="c.slug">
      <td>{{ c.name }}</td>
      <td><a :href="c.href">{{ c.slug }}</a></td>
    </tr>
  </tbody>
</table>
