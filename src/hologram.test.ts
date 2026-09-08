import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  ADDRESS_BITS, BASE, COINS, DONATE_URL, HANDLE_HEXBITS, HEXBIT_BITS, MERKABA_VERTICES, QPU_HOST, QPU_POINTS, RAYS, SEAL_TEN, TETRA, TRINITY, UUID_HEXBITS, VE_FACES,
  donateUrl, qpuChipOf, qpuExperienceHolds, qpuExperienceOf, qpuFacesOf, qpuHologramOf, qpuMachineOf, qpuMerkabaOf, qpuRosetteOf, qpuSeatOf, qpuSuperpositionsOf, qpuTetrahedraOf, qpuTokensOf, qpuTwoNOf, qpuWidthOf,
  throughVoid,
} from './hologram.js'

test('seat stays empty', () => {
  const s = qpuSeatOf()
  assert.equal(s.name, 'QPU')
  assert.equal(s.seat, 'empty')
  assert.equal(s.admits, 'nothing')
})

test('width is the five BindingPoint names', () => {
  const w = qpuWidthOf()
  assert.deepEqual(w.points, ['CPU', 'GPU', 'RAM', 'CACHE', 'STORAGE'])
  assert.equal(w.pentagram, QPU_POINTS.length)
  assert.equal(w.pentagram, 5)
})

test('hologram widths are derived, not stranded', () => {
  const h = qpuHologramOf()
  assert.equal(h.foundation, 0)
  assert.equal(h.debit, TRINITY)
  assert.equal(h.credit, HEXBIT_BITS + COINS)
  assert.equal(h.pentagram, QPU_POINTS.length)
  assert.equal(h.fold, BASE - COINS)
  assert.equal(h.octet, HANDLE_HEXBITS)
  assert.equal(h.veFaces, VE_FACES)
  assert.deepEqual(h.seal, [...SEAL_TEN])
  assert.equal(h.debit, 3)
  assert.equal(h.credit, 6)
  assert.equal(h.fold, 7)
  assert.equal(h.octet, 8)
  assert.equal(h.veFaces, 14)
})

test('fourteen faces pair through the void', () => {
  const faces = qpuFacesOf()
  assert.equal(faces.length, VE_FACES)
  assert.equal(throughVoid(0), 0)
  assert.equal(throughVoid(5), 5)
  for (const f of faces) assert.equal(f.opposite, throughVoid(f.face % BASE))
})

test('every superposition has fourteen reflections', () => {
  const rows = qpuSuperpositionsOf()
  assert.equal(rows.length, VE_FACES)
  let cells = 0
  for (const s of rows) {
    assert.equal(s.reflections.length, VE_FACES)
    assert.equal(s.reflections[0]!.value, s.opposite)
    cells += s.reflections.length
  }
  assert.equal(cells, VE_FACES * VE_FACES)
})

test('hologram CSS tokens are the planes', () => {
  const h = qpuHologramOf()
  const t = qpuTokensOf()
  assert.equal(t['--qpu-ve'], String(VE_FACES))
  assert.equal(t['--qpu-debit'], String(h.debit))
  assert.equal(t['--qpu-fold'], String(h.fold))
  assert.equal(t['--qpu-hue-step'], '40deg')
})

test('machine names the worker host', () => {
  assert.equal(QPU_HOST, 'unreal.uuidna.com')
  assert.equal(qpuMachineOf().host, QPU_HOST)
  assert.equal(qpuMachineOf().superpositions, VE_FACES)
  assert.equal(qpuMachineOf().reflections, VE_FACES)
})

test('donate door is the same Revolut wallet as uuidna', () => {
  assert.equal(DONATE_URL, 'https://revolut.me/ceccec')
  assert.equal(
    donateUrl('https://unreal.uuidna.com'),
    'https://revolut.me/ceccec?note=https%3A%2F%2Funreal.uuidna.com',
  )
})

test('2^n climb is the classical amplitude bound; every finite IEEE rung walks', () => {
  assert.equal(qpuTwoNOf(HEXBIT_BITS), 16)
  assert.equal(qpuTwoNOf(HANDLE_HEXBITS), 256)
  assert.equal(qpuTwoNOf(HEXBIT_BITS) * qpuTwoNOf(HEXBIT_BITS), qpuTwoNOf(HEXBIT_BITS * COINS))
  assert.equal(ADDRESS_BITS, UUID_HEXBITS * HEXBIT_BITS)
  assert.equal(ADDRESS_BITS, 128)
  assert.equal(qpuTwoNOf(HANDLE_HEXBITS * (HEXBIT_BITS + COINS)), 2 ** 48)
  assert.equal(qpuTwoNOf(ADDRESS_BITS), 2 ** 128)
  assert.throws(() => qpuTwoNOf(1024))
  assert.throws(() => qpuTwoNOf(-1))
  assert.throws(() => qpuTwoNOf(1.5))
})

test('novelty chip is two 7-ray rosettes fused at 0 with CPU/GPU balance', () => {
  const chip = qpuChipOf()
  const m = qpuMerkabaOf()
  assert.equal(chip.claimed, true)
  assert.equal(chip.holds, true)
  assert.equal(chip.novelty, 'merkaba')
  assert.equal(chip.hardware.seat, 'empty')
  assert.equal(RAYS, BASE - COINS)
  assert.equal(RAYS * COINS, VE_FACES)
  assert.equal(TETRA * COINS, MERKABA_VERTICES)
  assert.equal(MERKABA_VERTICES, HANDLE_HEXBITS)
  assert.deepEqual(qpuRosetteOf(1).rays, [0, 1, 2, 3, 4, 5, 6])
  assert.deepEqual(qpuRosetteOf(-1).rays, [0, 6, 5, 4, 3, 2, 1])
  assert.equal(m.clockwise.fuse, 0)
  assert.equal(m.counterclockwise.fuse, 0)
  assert.equal(chip.balance.cpu, 'CPU')
  assert.equal(chip.balance.gpu, 'GPU')
  assert.equal(qpuMachineOf().chip.claimed, true)
  const ex = qpuExperienceOf()
  assert.equal(ex.involution, true)
  assert.equal(qpuExperienceHolds(), true)
  assert.equal(ex.inner.rotor, 'CPU')
  assert.equal(ex.outer.rotor, 'GPU')
  assert.equal(qpuTetrahedraOf().inner.length, TETRA)
})
