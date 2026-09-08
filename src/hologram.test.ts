import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DONATE_URL, QPU_HOST, donateUrl, qpuFastenHolds, qpuFastenOf, qpuLicenceHostOf, qpuMachineOf, qpuSeatOf } from './hologram.js'
import { qpuLicenceHolds, qpuLicenceOf } from '@uuidna/qpu'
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
