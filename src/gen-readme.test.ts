import { test } from 'node:test'
import assert from 'node:assert/strict'
import { QPU_HOST, qpuHologramOf, qpuSeatOf } from './hologram.js'
import { parseTestReceipt, readmeOf } from './gen-readme.js'
import { qpuCompareOf } from './metrics.js'

test('TAP receipt parses pass/fail/duration', () => {
  const r = parseTestReceipt('# tests 10\n# pass 10\n# fail 0\n# skipped 0\n# duration_ms 228\n')
  assert.equal(r.tests, 10)
  assert.equal(r.pass, 10)
  assert.equal(r.fail, 0)
  assert.equal(r.durationMs, 228)
})

test('README is built from constructors and the test receipt', () => {
  const h = qpuHologramOf()
  const md = readmeOf({ tests: 10, pass: 10, fail: 0, skipped: 0, durationMs: 12 })
  assert.match(md, new RegExp(QPU_HOST))
  assert.match(md, new RegExp('`' + qpuSeatOf().seat + '`'))
  assert.match(md, new RegExp('debit ' + String(h.debit)))
  assert.match(md, new RegExp('VE ' + String(h.veFaces)))
  assert.match(md, /10\/10 pass in 12 ms/)
  assert.match(md, /debit \+ credit/)
  assert.equal((md.match(/^# /gm) ?? []).length, 1, 'one title — the old README had two copies')
  assert.match(md, /revolut\.me\/ceccec/)
  assert.match(md, /14/)
  assert.match(md, /Novelty chip/)
  assert.match(md, /qpu_merkaba_fusion_is_the_chip/)
  assert.match(md, /Proof of work/)
  assert.match(md, /complete /)
  const site = readmeOf({ tests: 10, pass: 10, fail: 0, skipped: 0, durationMs: 12 }, qpuCompareOf(), [], 'site')
  assert.match(site, /\/manual/)
})
