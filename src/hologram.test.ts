import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DONATE_URL, GLAGOLITIC_BASE, HEXBIT_PAGE, HEXBIT_STATES, QPU_HOST, donateUrl, qpuFastenHolds, qpuFastenOf, qpuGlagoliticLatexOf, qpuGlagoliticOf, qpuHexPageOf, qpuHologramOf, qpuLicenceHostOf, qpuMachineOf, qpuSeatOf } from './hologram.js'
import { qpuLicenceHolds, qpuLicenceOf } from '@uuidna/lean'
import { qpuPeersOf } from './scale.js'

test('occupancy rebinds the inner QPU host', () => {
  assert.equal(QPU_HOST, 'unreal.uuidna.com')
  assert.equal(qpuLicenceHostOf(), QPU_HOST)
  assert.equal(qpuMachineOf().host, QPU_HOST)
  assert.equal(qpuSeatOf().seat, 'empty')
  const cert = qpuLicenceOf()
  assert.equal(cert.offline, true)
  assert.equal(cert.subject, QPU_HOST)
  assert.equal(cert.engine, 'unreal')
  assert.equal(qpuLicenceHolds(cert), true)
})

test('fasten binds CPU; occupancy does not re-bench the inner QPU', () => {
  const f = qpuFastenOf()
  assert.equal(f.binds, 'cpu')
  assert.equal(f.concurrency, 1)
  assert.equal(f.isolation, 'none')
  assert.equal(qpuFastenHolds(f), true)
  assert.deepEqual(qpuPeersOf(), ['https://unreal.uuidna.com', 'https://qpu.uuidna.com'])
})

test('donate door is the same Revolut wallet as uuidna', () => {
  assert.equal(DONATE_URL, 'https://revolut.me/ceccec')
  assert.equal(
    donateUrl('https://unreal.uuidna.com'),
    'https://revolut.me/ceccec?note=https%3A%2F%2Funreal.uuidna.com',
  )
})

test('occupancy hologram consolidates ISA × point × host combinations', () => {
  const h = qpuHologramOf()
  assert.equal(h.octet, 8)
  assert.equal(h.pentagram, 5)
  assert.equal(h.veFaces, 14)
  assert.equal(h.combinations.hardware.isa.length, h.octet)
  assert.equal(h.combinations.hardware.runs.length, 4)
  assert.equal(h.combinations.hardware.points.length, 24)
  assert.equal(h.combinations.hardware.cartesian, 8 * 24 * 4)
  assert.equal(h.combinations.hardware.particle, 1)
  assert.equal(h.combinations.hardware.fetches, 0)
  assert.equal(h.fuse.at, 'once')
  assert.equal(h.fuse.fetches, 0)
  assert.equal(h.holds, true)
  assert.deepEqual(h.hardware.runs, ['qpu.uuidna.com', 'os.uuidna.com', 'games.uuidna.com', 'apps.uuidna.com'])
})

test('occupancy hologram learns from i386 and inner PQC census', () => {
  const h = qpuHologramOf()
  assert.equal(h.learn.architecture.alpine, 'x86')
  assert.equal(h.learn.architecture.kernel, 'i386')
  assert.equal(h.learn.architecture.bits, 32)
  assert.equal(h.learn.architecture.handle, 32)
  assert.equal(h.learn.architecture.address, 128)
  assert.deepEqual(h.learn.architecture.thirtyTwo, ['x86', 'armhf', 'armv7'])
  assert.equal(h.learn.crypto.inner, 'https://qpu.uuidna.com/pqc')
  assert.equal(h.learn.crypto.binds, false)
  assert.equal(h.learn.crypto.when, 'never')
  assert.equal(h.learn.crypto.fetches, 0)
  assert.ok(h.learn.crypto.census.includes('sha256_grover_margin_is_the_address'))
  assert.ok(h.learn.crypto.census.includes('grover_quadratic_bound'))
  assert.equal(h.holds, true)
})

test('Glagolitic is the hexbit page — sixteen glyphs, also hex', () => {
  assert.equal(HEXBIT_PAGE.length, HEXBIT_STATES)
  assert.equal(qpuGlagoliticOf(0), String.fromCodePoint(GLAGOLITIC_BASE))
  assert.equal(qpuGlagoliticOf(HEXBIT_STATES - 1), String.fromCodePoint(GLAGOLITIC_BASE + HEXBIT_STATES - 1))
  assert.equal(qpuGlagoliticLatexOf(10), '\\mathtt{a}')
  assert.equal(HEXBIT_PAGE[10], 'a')
  const page = qpuHexPageOf(10)
  assert.equal(page.rosetta, page.hex)
  assert.equal(page.payload, page.hex)
})
