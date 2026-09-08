// chess — Unreal QPU chessboard. Occupancy of sealed board widths. Not a game engine.
// Desk wiring. Numbers and addresses. Hardware QPU lane stays empty.
import {
  ADDRESS_BITS, BASE, COINS, HANDLE_HEXBITS, HEXBIT_BITS, RAYS, TRINITY, UUID_HEXBITS, VE_FACES,
  qpuExperienceHolds, qpuExperienceOf, qpuSeatOf,
} from './hologram.js'
import { UNREAL_FILTERS, UNREAL_PLUGINS, qpuUnrealEngineHolds, qpuUnrealEngineOf } from './unreal.js'

/** Files a–h — handle tiles. */
export const CHESS_FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const

/** Ranks 1–8 — handle tiles. */
export const CHESS_RANKS = [1, 2, 3, 4, 5, 6, 7, 8] as const

/** Six kinds per side — hexbit + coins. */
export const CHESS_KINDS = ['K', 'Q', 'R', 'B', 'N', 'P'] as const

/** Knight (±1,±2) and (±2,±1) — eight handle offsets. */
export const CHESS_KNIGHT = [
  [1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1],
] as const

export const CHESS_START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'

const GLYPH: Record<string, string> = {
  K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙',
  k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟',
}

const kindOf = (unit: string): (typeof CHESS_KINDS)[number] =>
  unit.toUpperCase() as (typeof CHESS_KINDS)[number]

const sideOf = (unit: string): 'White' | 'Black' =>
  unit === unit.toUpperCase() ? 'White' : 'Black'

export type ChessSquare = {
  file: (typeof CHESS_FILES)[number]
  rank: (typeof CHESS_RANKS)[number]
  i: number
  colour: 'light' | 'dark'
  name: string
  unit: string | null
  glyph: string
  kind: (typeof CHESS_KINDS)[number] | null
  side: 'White' | 'Black' | null
}

const squareOf = (file: number, rankIndex: number, unit: string | null): ChessSquare => {
  const f = CHESS_FILES[file]!
  const rank = CHESS_RANKS[rankIndex]!
  const colour: 'light' | 'dark' = (file + rankIndex) % 2 === 0 ? 'dark' : 'light'
  return {
    file: f,
    rank,
    i: file * HANDLE_HEXBITS + rankIndex,
    colour,
    name: `${f}${rank}`,
    unit,
    glyph: unit ? (GLYPH[unit] ?? unit) : '',
    kind: unit ? kindOf(unit) : null,
    side: unit ? sideOf(unit) : null,
  }
}

/** Parse a FEN placement into 64 squares. Rank 8 is the first segment. */
export const qpuChessSquaresOf = (fen = CHESS_START_FEN): ChessSquare[] => {
  const placement = (fen.trim().split(/\s+/)[0] ?? '')
  const rows = placement.split('/')
  if (rows.length !== HANDLE_HEXBITS) return []
  const out: ChessSquare[] = []
  for (let ri = 0; ri < rows.length; ri++) {
    const rankIndex = HANDLE_HEXBITS - 1 - ri
    let file = 0
    for (const ch of rows[ri] ?? '') {
      if (ch >= '1' && ch <= '8') {
        const n = Number(ch)
        for (let k = 0; k < n; k++) {
          if (file >= HANDLE_HEXBITS) return []
          out.push(squareOf(file, rankIndex, null))
          file++
        }
        continue
      }
      if (file >= HANDLE_HEXBITS) return []
      if (!GLYPH[ch]) return []
      out.push(squareOf(file, rankIndex, ch))
      file++
    }
    if (file !== HANDLE_HEXBITS) return []
  }
  return out.length === HANDLE_HEXBITS * HANDLE_HEXBITS ? out : []
}

/** Rook from a1 on an open board: seven along the file, seven along the rank. */
export const qpuChessRookReachOf = (): string[] => {
  const file = CHESS_FILES[0]!
  const rank = CHESS_RANKS[0]!
  const alongFile = CHESS_RANKS.filter((r) => r !== rank).map((r) => `${file}${r}`)
  const alongRank = CHESS_FILES.filter((f) => f !== file).map((f) => `${f}${rank}`)
  return [...alongFile, ...alongRank]
}

/** Unreal QPU chess. Board widths occupy the engine. Editor seat empty. */
export const qpuUnrealChessOf = (fen = CHESS_START_FEN) => {
  const engine = qpuUnrealEngineOf()
  const experience = qpuExperienceOf()
  const squares = qpuChessSquaresOf(fen)
  const light = squares.filter((s) => s.colour === 'light')
  const dark = squares.filter((s) => s.colour === 'dark')
  const pieces = squares.filter((s) => s.unit != null)
  const rook = RAYS + RAYS
  const knight = CHESS_KNIGHT.length
  const queen = RAYS + RAYS + RAYS
  const first = HANDLE_HEXBITS * COINS + COINS * COINS
  const states = CHESS_KINDS.length + CHESS_KINDS.length + 1
  const reach = qpuChessRookReachOf()
  const plugins = reach.map((name, i) => ({
    square: name,
    plugin: UNREAL_PLUGINS[i]!,
    filter: UNREAL_FILTERS[i] ?? null,
    face: i,
  }))
  const sides = [
    { name: 'White' as const, rotor: experience.inner.rotor, glow: experience.inner.glow, units: pieces.filter((p) => p.side === 'White').length },
    { name: 'Black' as const, rotor: experience.outer.rotor, glow: experience.outer.glow, units: pieces.filter((p) => p.side === 'Black').length },
  ]
  const href = new URL('/chess', `https://${engine.runtime.host}/`).href
  const holds =
    CHESS_FILES.length === HANDLE_HEXBITS &&
    CHESS_RANKS.length === HANDLE_HEXBITS &&
    squares.length === HANDLE_HEXBITS * HANDLE_HEXBITS &&
    squares.length === experience.outer.glow &&
    light.length === UUID_HEXBITS &&
    dark.length === UUID_HEXBITS &&
    squares.length + squares.length === ADDRESS_BITS &&
    pieces.length === UUID_HEXBITS &&
    rook === VE_FACES &&
    rook === engine.plugins.length &&
    rook === reach.length &&
    knight === HANDLE_HEXBITS &&
    knight === engine.automation.length &&
    queen === RAYS * TRINITY &&
    first === 20 &&
    states === BASE + HEXBIT_BITS &&
    sides.length === COINS &&
    sides[0]!.units === UUID_HEXBITS / COINS &&
    sides[1]!.units === UUID_HEXBITS / COINS &&
    plugins.length === VE_FACES &&
    new URL(href).protocol === 'https:' &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuExperienceHolds() &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal QPU Chess',
    kind: 'chess' as const,
    fen,
    holds,
    seat: qpuSeatOf().seat,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    play: 'StandaloneGame' as const,
    streaming: { ...engine.streaming, href },
    files: [...CHESS_FILES],
    ranks: [...CHESS_RANKS],
    kinds: [...CHESS_KINDS],
    knight: CHESS_KNIGHT.map(([df, dr]) => ({ df, dr })),
    squares,
    light: light.length,
    dark: dark.length,
    pieces: pieces.length,
    rook,
    queen,
    first,
    states,
    reach,
    plugins,
    sides,
    experience,
    chip: qpuSeatOf(),
    faces: VE_FACES,
    handle: HANDLE_HEXBITS,
    board: HANDLE_HEXBITS * HANDLE_HEXBITS,
    address: ADDRESS_BITS,
  }
}

export const qpuUnrealChessHolds = (c = qpuUnrealChessOf()): boolean => {
  const a1 = c.squares.find((s) => s.name === 'a1')
  return (
    c.holds === true &&
    c.seat === 'empty' &&
    c.squares.length === c.board &&
    a1?.name === 'a1' &&
    a1.colour === 'dark' &&
    a1.unit === 'R' &&
    c.reach.length === VE_FACES &&
    c.plugins[0]!.plugin === 'Rendering'
  )
}
