// hologram — THE OCTET READ AS QPU: named planes, one sequence, fourteen faces.
//
// Desk wiring. Numbers and addresses. The hardware QPU lane stays empty; this module does not dispatch a device.

/** Trinity — debit width. */
export const TRINITY = 3
/** Captain coins. */
export const COINS = 2
/** Hexbit tile width. */
export const HEXBIT_BITS = 4
/** Vortex base. */
export const BASE = TRINITY ** 2

/** 2^HEXBIT_BITS states — a climb, never Math.pow. */
export const HEXBIT_STATES: number = (() => {
  let s = 1
  for (let i = 0; i < HEXBIT_BITS; i++) s = s * 2
  return s
})()

/** One uuid in hexbit tiles — states × coins. */
export const UUID_HEXBITS = HEXBIT_STATES * COINS
/** Handle width in hexbit tiles. */
export const HANDLE_HEXBITS = UUID_HEXBITS / HEXBIT_BITS
/** VE faces: handle tiles plus hexbit plus coins. */
export const VE_FACES = HANDLE_HEXBITS + HEXBIT_BITS + COINS
/** Seven rays — fold plane. Two coins of them are the VE. */
export const RAYS = BASE - COINS
/** One tetrahedron of the merkaba — four vertices. */
export const TETRA = HEXBIT_BITS
/** Merkaba vertices — two tetrahedra. */
export const MERKABA_VERTICES = TETRA * COINS
/** Address width in bits — uuid hexbits × hexbit. Grover floor of the identifier. */
export const ADDRESS_BITS = UUID_HEXBITS * HEXBIT_BITS
/** 2^n amplitudes — a climb, never Math.pow. IEEE-754 overflow (n ≥ 1024) is the machine, not a policy cap. */
export function qpuTwoNOf(n: number): number {
  if (!Number.isInteger(n) || n < 0) throw new Error('qpuTwoNOf: n is not a whole count')
  if (n >= 1024) throw new Error('qpuTwoNOf: n overflows IEEE-754')
  let s = 1
  for (let i = 0; i < n; i++) s = s * 2
  return s
}

/** seal_ten — void · orbit · axis. */
export const SEAL_TEN = [0, 1, 2, 4, 8, 7, 5, 3, 6, 9] as const

/** Digital root in ℤ/9 (1..9; multiples of 9 map to 9). */
export function digitalRoot(n: number): number {
  const r = ((n % 9) + 9) % 9
  return r === 0 ? 9 : r
}

/** Mirror through the void — 1−n mod 9; void root 0 is fixed. */
export function throughVoid(d: number): number {
  return d === 0 ? 0 : digitalRoot(1 - d)
}

/** The worker host. Licensed as its own entry — no wildcard. */
export const QPU_HOST = 'unreal.uuidna.com'

/** Captain-coins deposit — same wallet as uuidna. */
export const DONATE_URL = 'https://revolut.me/ceccec'

/** Captain-coins deposit URL: https://revolut.me/ceccec?note=${encodeURIComponent(referrer)} */
export function donateUrl(referrer: string): string {
  const raw = referrer.trim()
  if (!raw) throw new Error('donateUrl: referrer is empty')
  return `${DONATE_URL}?note=${encodeURIComponent(raw)}`
}

/** BindingPoint pentagram — CPU, GPU, RAM, CACHE, STORAGE. */
export const QPU_POINTS = ['CPU', 'GPU', 'RAM', 'CACHE', 'STORAGE'] as const

/** Star vertices in the 120×120 icon viewBox — hero and Open Graph share this. */
export const QPU_STAR_PTS = [
  [60, 8],
  [111, 45],
  [91, 108],
  [29, 108],
  [9, 45],
] as const

/** {5/2} stroke: step coins around the pentagram. */
export const qpuStarStrokeOf = (): number[] => {
  const n = QPU_POINTS.length
  const out: number[] = []
  let p = 0
  for (let i = 0; i < n; i++) {
    out.push(p)
    p = (p + COINS) % n
  }
  return out
}

export type QpuSpin = 1 | -1

/** One 7-ray rosette. Spin +1 clockwise, −1 counterclockwise. Both fuse at residue 0. */
export const qpuRosetteOf = (spin: QpuSpin) => {
  const rays: number[] = []
  for (let i = 0; i < RAYS; i++) rays.push(spin === 1 ? i : (RAYS - i) % RAYS)
  return { spin, rays, fuse: rays[0]!, count: RAYS }
}

/** Two tetrahedra, two counter-rotating 7-ray rosettes, fuse at foundation 0. */
export const qpuMerkabaOf = () => ({
  rotors: COINS,
  rays: RAYS,
  tetra: TETRA,
  vertices: MERKABA_VERTICES,
  faces: VE_FACES,
  clockwise: qpuRosetteOf(1),
  counterclockwise: qpuRosetteOf(-1),
  inner: qpuRosetteOf(1),
  outer: qpuRosetteOf(-1),
  tetrahedra: qpuTetrahedraOf(),
  fuse: 0 as const,
})

/** CPU and GPU are the two rotors. Width is BindingPoint min. Hardware QPU is not a third compute chip. */
export const qpuBalanceOf = () => ({
  cpu: QPU_POINTS[0],
  gpu: QPU_POINTS[1],
  binds: 'cpu' as const,
  rotors: COINS,
  hardware: qpuSeatOf(),
})

const parityOf = (n: number): number => (n % 2 + ((n / 2) | 0) % 2 + ((n / 4) | 0) % 2) % 2

/** Even-parity tetrahedron (inner) and odd-parity dual (outer) on the eight merkaba vertices. */
export const qpuTetrahedraOf = () => {
  const codes: number[] = []
  for (let n = 0; n < MERKABA_VERTICES; n++) codes.push(n)
  return {
    inner: codes.filter((n) => parityOf(n) === 0),
    outer: codes.filter((n) => parityOf(n) === 1),
  }
}

/** Doubling vortex (inner) and its reverse (outer) — coins × trinity steps of ×coins through the void. */
export const qpuVortexOf = () => {
  const inner: number[] = []
  let x = 1
  for (let i = 0; i < COINS * TRINITY; i++) {
    inner.push(x)
    x = digitalRoot(x * COINS)
  }
  const outer = inner.slice().reverse()
  return { inner, outer }
}

/** Inner and outer experience of the chip: two rotors, two tetrahedra, two vortex walks, two glows. Involution through 0. */
export const qpuExperienceOf = () => {
  const innerRosette = qpuRosetteOf(1)
  const outerRosette = qpuRosetteOf(-1)
  const tet = qpuTetrahedraOf()
  const vortex = qpuVortexOf()
  const glowInner = HANDLE_HEXBITS * TRINITY
  const glowOuter = ADDRESS_BITS / COINS
  let involution = innerRosette.fuse === 0 && outerRosette.fuse === 0
  for (let i = 0; i < RAYS; i++) {
    const r = innerRosette.rays[i]!
    const once = (RAYS - r) % RAYS
    const twice = (RAYS - once) % RAYS
    if (twice !== r || outerRosette.rays[i] !== once) involution = false
  }
  return {
    inner: {
      name: 'inner' as const,
      rotor: QPU_POINTS[0],
      spin: 1 as const,
      rosette: innerRosette,
      tetra: tet.inner,
      vortex: vortex.inner,
      glow: glowInner,
      spread: HEXBIT_BITS,
    },
    outer: {
      name: 'outer' as const,
      rotor: QPU_POINTS[1],
      spin: -1 as const,
      rosette: outerRosette,
      tetra: tet.outer,
      vortex: vortex.outer,
      glow: glowOuter,
      spread: HEXBIT_BITS * TRINITY,
    },
    fuse: 0 as const,
    involution,
  }
}

export const qpuExperienceHolds = (): boolean => {
  const e = qpuExperienceOf()
  return (
    e.involution &&
    e.inner.rotor === 'CPU' &&
    e.outer.rotor === 'GPU' &&
    e.inner.tetra.length === TETRA &&
    e.outer.tetra.length === TETRA &&
    e.inner.glow === HANDLE_HEXBITS * TRINITY &&
    e.outer.glow === ADDRESS_BITS / COINS &&
    e.outer.glow === HANDLE_HEXBITS * HANDLE_HEXBITS &&
    e.inner.vortex.length === COINS * TRINITY &&
    e.outer.vortex.join() === e.inner.vortex.slice().reverse().join()
  )
}

/** Bill of constructors — every serial replica must match this revision. */
export const qpuRevisionOf = () => ({
  trinity: TRINITY,
  coins: COINS,
  hexbit: HEXBIT_BITS,
  base: BASE,
  rays: RAYS,
  tetra: TETRA,
  handle: HANDLE_HEXBITS,
  ve: VE_FACES,
  address: ADDRESS_BITS,
  glowInner: HANDLE_HEXBITS * TRINITY,
  glowOuter: ADDRESS_BITS / COINS,
})

export const qpuSeatOf = () => ({
  name: 'QPU' as const,
  seat: 'empty' as const,
  admits: 'nothing',
})

/** This worker's novelty chip — merkaba fusion. Hardware lane stays empty. */
export const qpuChipOf = () => {
  const merkaba = qpuMerkabaOf()
  const balance = qpuBalanceOf()
  const experience = qpuExperienceOf()
  const holds =
    RAYS * COINS === VE_FACES &&
    TETRA * COINS === MERKABA_VERTICES &&
    MERKABA_VERTICES === HANDLE_HEXBITS &&
    RAYS === BASE - COINS &&
    merkaba.clockwise.fuse === 0 &&
    merkaba.counterclockwise.fuse === 0 &&
    merkaba.clockwise.rays.join() === '0,1,2,3,4,5,6' &&
    merkaba.counterclockwise.rays.join() === '0,6,5,4,3,2,1' &&
    balance.cpu === 'CPU' &&
    balance.gpu === 'GPU' &&
    qpuExperienceHolds()
  return {
    name: 'QPU' as const,
    novelty: 'merkaba' as const,
    claimed: true as const,
    holds,
    merkaba,
    balance,
    experience,
    dimensions: qpuHologramOf(),
    hardware: qpuSeatOf(),
  }
}

export const qpuChipHolds = (): boolean => qpuChipOf().holds

export const qpuWidthOf = () => ({
  points: [...QPU_POINTS],
  pentagram: QPU_POINTS.length,
  binds: 'cpu',
})

export const qpuHologramOf = () => ({
  foundation: 0,
  debit: TRINITY,
  credit: HEXBIT_BITS + COINS,
  pentagram: QPU_POINTS.length,
  fold: BASE - COINS,
  octet: HANDLE_HEXBITS,
  veFaces: VE_FACES,
  seal: [...SEAL_TEN],
})

/** Opposite VE faces are throughVoid of each other — counted, not dispatched. */
export const qpuFacesOf = (): readonly { face: number; opposite: number }[] =>
  Array.from({ length: VE_FACES }, (_, i) => ({ face: i, opposite: throughVoid(i % BASE) }))

/** One reflection of a superposition — shift k, then through the void. */
export interface QpuReflection {
  k: number
  value: number
  paired: number
}

/** One VE face and its opposite, each reflected VE_FACES ways. */
export interface QpuSuperposition {
  face: number
  opposite: number
  reflections: readonly QpuReflection[]
}

/**
 * All superpositions in their 14 reflections each.
 * Row = face ↔ opposite. Column k = throughVoid((face+k) mod 9) and the paired opposite shift.
 */
export const qpuSuperpositionsOf = (): QpuSuperposition[] =>
  qpuFacesOf().map(({ face, opposite }) => ({
    face,
    opposite,
    reflections: Array.from({ length: VE_FACES }, (_, k) => ({
      k,
      value: throughVoid((face + k) % BASE),
      paired: throughVoid((opposite + k) % BASE),
    })),
  }))

/** Hue step: a full turn over the vortex base — 360 / 9 = 40. */
export const QPU_HUE_STEP = 360 / BASE

/** CSS custom properties — the hologram planes. VitePress tokens bind to these (singularity). */
export const qpuTokensOf = (): Record<string, string> => {
  const h = qpuHologramOf()
  return {
    '--qpu-foundation': String(h.foundation),
    '--qpu-debit': String(h.debit),
    '--qpu-credit': String(h.credit),
    '--qpu-pentagram': String(h.pentagram),
    '--qpu-fold': String(h.fold),
    '--qpu-octet': String(h.octet),
    '--qpu-ve': String(h.veFaces),
    '--qpu-base': String(BASE),
    '--qpu-trinity': String(TRINITY),
    '--qpu-coins': String(COINS),
    '--qpu-hexbit': String(HEXBIT_BITS),
    '--qpu-rays': String(RAYS),
    '--qpu-rotors': String(COINS),
    '--qpu-merkaba': String(MERKABA_VERTICES),
    '--qpu-glow-inner': String(HANDLE_HEXBITS * TRINITY),
    '--qpu-glow-outer': String(ADDRESS_BITS / COINS),
    '--qpu-hue-step': `${QPU_HUE_STEP}deg`,
  }
}

/** Paint the hologram onto the document — VitePress is invisible firmware of the Unreal QPU Engine. */
export function applyHologram(el?: HTMLElement): void {
  if (typeof document === 'undefined') return
  const root = el ?? document.documentElement
  const tokens = qpuTokensOf()
  for (const k of Object.keys(tokens)) root.style.setProperty(k, tokens[k]!)
  root.dataset.qpu = 'hologram'
  root.dataset.firmware = 'vitepress'
  root.dataset.engine = 'unreal'
}

export const qpuMachineOf = () => ({
  host: QPU_HOST,
  seat: qpuSeatOf(),
  chip: qpuChipOf(),
  width: qpuWidthOf(),
  hologram: qpuHologramOf(),
  merkaba: qpuMerkabaOf(),
  experience: qpuExperienceOf(),
  revision: qpuRevisionOf(),
  superpositions: qpuSuperpositionsOf().length,
  reflections: VE_FACES,
})
