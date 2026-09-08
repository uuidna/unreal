---
title: Unreal QPU Chess
description: Eight files times eight ranks is the outer glow. A rook on an open board reaches fourteen Unreal plugin faces. Knight eight is the handle. UnrealEditor empty.
outline: deep
---

# Unreal QPU Chess <Badge type="warning" text="editor empty" />

<script setup>
import QpuChess from './.vitepress/theme/QpuChess.vue'
import { qpuUnrealChessOf } from '../src/chess.ts'
const chess = qpuUnrealChessOf()
</script>

<QpuChess />

Product `{{ chess.product }}`. Holds `{{ chess.holds }}`. Play `{{ chess.play }}`. FEN `{{ chess.fen }}`.

Board `{{ chess.board }}` · light `{{ chess.light }}` · dark `{{ chess.dark }}` · pieces `{{ chess.pieces }}` · rook `{{ chess.rook }}` · queen `{{ chess.queen }}` · first `{{ chess.first }}` · states `{{ chess.states }}`.

White rotor `{{ chess.sides[0].rotor }}` · Black rotor `{{ chess.sides[1].rotor }}`. Firmware `{{ chess.firmware.name }}` visible `{{ chess.firmware.visible }}`.

## Rook · {{ chess.rook }} plugin faces

<table>
  <thead>
    <tr><th>Square</th><th>Face</th><th>Plugin</th></tr>
  </thead>
  <tbody>
    <tr v-for="p in chess.plugins" :key="p.face">
      <td><code>{{ p.square }}</code></td>
      <td>{{ p.face }}</td>
      <td>{{ p.plugin }}</td>
    </tr>
  </tbody>
</table>

[`chessboard_sixty_four`](https://uuidna.com/theorem/chessboard_sixty_four) · [`rook_open_board_fourteen`](https://uuidna.com/theorem/rook_open_board_fourteen) · [`knight_has_eight_moves`](https://uuidna.com/theorem/knight_has_eight_moves) · [`chessboard_two_colours`](https://uuidna.com/theorem/chessboard_two_colours)

::: info JSON
`curl -sS https://unreal.uuidna.com/chess`
:::
