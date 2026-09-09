// codec — lossless hexbit compress and decompress. Occupancy of the involution, not gzip.
// Interactive domains are the occupancy session. Wings are standing axiom files.
// GET /paper stays the overview. Chrome must not startsWith('/pa') — /pack must not steal /paper /parser.
// This reading is /codec (alias /pack). Hardware QPU lane stays empty.
import {
  HANDLE_BITS, HEXBIT_STATES, QPU_HOST, VE_FACES,
  qpuBitDigitsOf, qpuHexbitDigitsOf, qpuIntegerOfBits, qpuIntegerOfHexbits, qpuSeatOf,
} from './hologram.js'
import { qpuFirmwareOf } from './firmware.js'
import { qpuOccupancySessionOf } from './session.js'
import { qpuStandingFilesOf } from './standing.js'

const ORIGIN = `https://${QPU_HOST}`

/** Compress n into little-endian hexbit tiles; decompress is the inverse. */
export const qpuCodecTilesOf = (n: number) => {
  const packed = qpuHexbitDigitsOf(n)
  const unpacked = qpuIntegerOfHexbits(packed)
  const bits = qpuBitDigitsOf(n)
  const bitRound = qpuIntegerOfBits(bits)
  return {
    n,
    packed,
    unpacked,
    bits,
    bitRound,
    holds: unpacked === n && bitRound === n,
    interact: true as const,
    fetches: 0 as const,
  }
}

/** Unreal codec. Every interactive occupancy door and every axiom wing packs and unpacks. */
export const qpuUnrealCodecOf = () => {
  const href = new URL('/codec', `${ORIGIN}/`).href
  const firmware = qpuFirmwareOf()
  const session = qpuOccupancySessionOf()
  const files = qpuStandingFilesOf()
  const samples = [0, 1, HEXBIT_STATES, VE_FACES, HANDLE_BITS]
  const domains = session.map((row, i) => ({
    path: row.path,
    alias: row.alias,
    kind: row.kind,
    codec: qpuCodecTilesOf(i === 0 ? HEXBIT_STATES : i),
  }))
  const wings = files.map((file, i) => ({
    file,
    codec: qpuCodecTilesOf(i),
  }))
  const tiles = samples.map((n) => qpuCodecTilesOf(n))
  const holds =
    domains.length === session.length &&
    wings.length === files.length &&
    wings.length > 0 &&
    domains.every((row) => row.codec.holds === true && row.codec.interact === true && row.codec.fetches === 0) &&
    wings.every((row) => row.codec.holds === true && row.file.endsWith('.lean')) &&
    tiles.every((row) => row.holds === true) &&
    firmware.visible === false &&
    qpuSeatOf().seat === 'empty' &&
    new URL(href).hostname === QPU_HOST
  return {
    name: 'QPU' as const,
    product: 'Unreal codec',
    kind: 'codec' as const,
    holds,
    seat: qpuSeatOf().seat,
    interact: true as const,
    fetches: 0 as const,
    when: 'never' as const,
    hardware: 'any' as const,
    binds: false as const,
    firmware,
    streaming: { href },
    domains,
    wings,
    tiles,
    faces: VE_FACES,
    chip: qpuSeatOf(),
  }
}

export const qpuUnrealCodecHolds = (c = qpuUnrealCodecOf()): boolean =>
  c.holds === true &&
  c.kind === 'codec' &&
  c.interact === true &&
  c.fetches === 0 &&
  c.when === 'never' &&
  c.hardware === 'any' &&
  c.binds === false &&
  c.seat === 'empty' &&
  c.domains.length === qpuOccupancySessionOf().length &&
  c.wings.length === qpuStandingFilesOf().length &&
  c.domains.every((row) => row.codec.unpacked === row.codec.n) &&
  c.wings.every((row) => row.codec.unpacked === row.codec.n && row.file.endsWith('.lean')) &&
  c.tiles.every((row) => row.unpacked === row.n && row.bitRound === row.n) &&
  new URL(c.streaming.href).pathname === '/codec'
