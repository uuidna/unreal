import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  ADDRESS_BITS, HANDLE_HEXBITS, QPU_HOST, UUID_HEXBITS, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  CHESS_FILES, CHESS_KNIGHT, CHESS_RANKS, CHESS_START_FEN,
  qpuChessRookReachOf, qpuChessSquaresOf, qpuUnrealChessHolds, qpuUnrealChessOf,
} from './chess.js'
import { UNREAL_PLUGINS } from './unreal.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('Unreal chess occupies 8×8, two colours, rook 14, knight 8; editor empty', () => {
  const c = qpuUnrealChessOf()
  assert.equal(c.product, 'Unreal QPU Chess')
  assert.equal(c.kind, 'chess')
  assert.equal(c.fen, CHESS_START_FEN)
  assert.equal(c.seat, qpuSeatOf().seat)
  assert.equal(c.editor.seat, 'empty')
  assert.equal(c.play, 'StandaloneGame')
  assert.equal(c.files.length, HANDLE_HEXBITS)
  assert.equal(c.ranks.length, HANDLE_HEXBITS)
  assert.equal(c.board, HANDLE_HEXBITS * HANDLE_HEXBITS)
  assert.equal(c.squares.length, 64)
  assert.equal(c.light, UUID_HEXBITS)
  assert.equal(c.dark, UUID_HEXBITS)
  assert.equal(c.light + c.dark, c.board)
  assert.equal(c.board + c.board, ADDRESS_BITS)
  assert.equal(c.pieces, UUID_HEXBITS)
  assert.equal(c.rook, VE_FACES)
  assert.equal(c.reach.length, VE_FACES)
  assert.equal(CHESS_KNIGHT.length, HANDLE_HEXBITS)
  assert.equal(c.knight.length, HANDLE_HEXBITS)
  assert.equal(c.queen, 21)
  assert.equal(c.first, 20)
  assert.equal(c.states, 13)
  assert.equal(c.plugins.length, UNREAL_PLUGINS.length)
  assert.equal(c.plugins[0]!.square, 'a2')
  assert.equal(c.sides[0]!.rotor, 'CPU')
  assert.equal(c.sides[1]!.rotor, 'GPU')
  assert.equal(new URL(c.streaming.href).pathname, '/chess')
  assert.equal(qpuUnrealChessHolds(c), true)
  const a1 = c.squares.find((s) => s.name === 'a1')!
  assert.equal(a1.colour, 'dark')
  assert.equal(a1.unit, 'R')
  assert.equal(qpuChessSquaresOf('8/8/8/8/8/8/8').length, 0)
  assert.equal(qpuChessRookReachOf().length, VE_FACES)
  assert.deepEqual([...CHESS_FILES], ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'])
  assert.deepEqual([...CHESS_RANKS], [1, 2, 3, 4, 5, 6, 7, 8])
})

test('GET /chess and MCP qpu_chess return the board occupancy', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/chess`))
  assert.equal(res.status, 200)
  const body = await res.json() as { holds: boolean; board: number; rook: number; product: string }
  assert.equal(body.product, 'Unreal QPU Chess')
  assert.equal(body.holds, true)
  assert.equal(body.board, 64)
  assert.equal(body.rook, 14)
  const mcp = await qpuMcpCall('qpu_chess', {}) as { kind: string; pieces: number }
  assert.equal(mcp.kind, 'chess')
  assert.equal(mcp.pieces, 32)
})
