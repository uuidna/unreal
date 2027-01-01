import { test } from 'node:test'
import assert from 'node:assert/strict'
import { QPU_HOST, qpuHologramOf, qpuSeatOf, VE_FACES } from './hologram.js'
import {
  apaNameOf, apaParentOf, apaSoftwareOf, citationOf, githubOf, markdownHrefsOf, parseTestReceipt,
  readmeOf, repoDirOf, titleOf, wranglerNameOf,
} from './gen-readme.js'
import { qpuCompareOf } from './metrics.js'
import { qpuViteDoorsOf } from './chrome.js'
import { handleQpuFetch } from './edge.js'
import { DATE_RELEASED, UUIDNA_TITLE, yearReleasedOf } from './standing.js'
import { QPU_WORKER } from './blueprint.js'
import { QPU_MCP_NAME, QPU_VERSION } from './version.js'

test('TAP receipt parses pass/fail/duration', () => {
  const r = parseTestReceipt('# tests 10\n# pass 10\n# fail 0\n# skipped 0\n# duration_ms 228\n')
  assert.equal(r.tests, 10)
  assert.equal(r.pass, 10)
  assert.equal(r.fail, 0)
  assert.equal(r.durationMs, 228)
})

test('title, wrangler, github, and APA name are derived', () => {
  assert.equal(titleOf(), 'Unreal QPU Engine')
  assert.equal(wranglerNameOf(), QPU_MCP_NAME)
  assert.equal(wranglerNameOf(), QPU_WORKER)
  assert.equal(githubOf(), 'https://github.com/uuidna/unreal')
  assert.equal(repoDirOf(githubOf()), 'unreal')
  assert.equal(yearReleasedOf(), Number(DATE_RELEASED.slice(0, 4)))
  assert.throws(() => githubOf({ name: '@uuidna/x', version: '0' }))
  assert.throws(() => titleOf({ name: '@uuidna/x', version: '0', description: '' }))
})

test('APA 7th software reference is author–date', () => {
  const live = `https://${QPU_HOST}`
  const line = apaSoftwareOf(titleOf(), QPU_VERSION, live)
  assert.equal(line, `${apaNameOf()} (${yearReleasedOf()}). ${titleOf()} (Version ${QPU_VERSION}) [Computer software]. ${live}`)
  assert.match(apaParentOf(), new RegExp(UUIDNA_TITLE.replace(/[—–]/g, '.')))
})

test('CITATION.cff is this package, not the parent QPU worker', () => {
  const cff = citationOf()
  assert.match(cff, /cff-version: 1\.2\.0/)
  assert.match(cff, new RegExp(`title: "${titleOf()}"`))
  assert.match(cff, new RegExp(`date-released: "${DATE_RELEASED}"`))
  assert.match(cff, /type: software/)
  assert.match(cff, new RegExp(QPU_HOST))
  assert.match(cff, /github\.com\/uuidna\/unreal/)
  assert.match(cff, /@uuidna\/unreal/)
  assert.doesNotMatch(cff, /preferred-citation/)
  assert.doesNotMatch(cff, /qpu\.uuidna\.com/)
  assert.doesNotMatch(cff, /github\.com\/uuidna\/qpu/)
  assert.doesNotMatch(cff, /quantum supremacy/)
  assert.doesNotMatch(cff, /Qiskit/)
  assert.doesNotMatch(cff, /revolut\.me/)
  assert.doesNotMatch(cff, /^identifiers:/m)
  assert.match(cff, /doi: "10\.5281\/zenodo\.22256708"/)
})

test('README is a standard software page with APA references', () => {
  const h = qpuHologramOf()
  const md = readmeOf({ tests: 10, pass: 10, fail: 0, skipped: 0, durationMs: 12 })
  assert.match(md, new RegExp(`^# ${titleOf()}`, 'm'))
  assert.equal((md.match(/^# /gm) ?? []).length, 1)
  assert.match(md, new RegExp(QPU_HOST))
  assert.match(md, new RegExp(qpuSeatOf().seat))
  assert.match(md, new RegExp('debit ' + String(h.debit)))
  assert.match(md, new RegExp('VE ' + String(h.veFaces)))
  assert.match(md, /10\/10 pass in 12 ms/)
  assert.match(md, /holds/)
  assert.match(md, /github\.com\/uuidna\/unreal/)
  assert.match(md, /npm install @uuidna\/unreal/)
  assert.match(md, /## Citation/)
  assert.match(md, new RegExp(apaNameOf().replace(/\./g, '\\.') + ` \\(${yearReleasedOf()}\\)\\.`))
  assert.match(md, /\[Computer software\]/)
  assert.doesNotMatch(md, /github\.com\/uuidna\/qpu/)
  assert.doesNotMatch(md, /qpu\.uuidna\.com/)
  assert.doesNotMatch(md, /Novelty chip/)
  assert.doesNotMatch(md, /Proof of work/)
  assert.doesNotMatch(md, /quantum supremacy/)
  const site = readmeOf({ tests: 10, pass: 10, fail: 0, skipped: 0, durationMs: 12 }, qpuCompareOf(), [], 'site')
  assert.match(site, /\/manual/)
})

test('README links Payload UI nav doors and those JSON doors hold', async () => {
  const md = readmeOf({ tests: 10, pass: 10, fail: 0, skipped: 0, durationMs: 12 })
  const site = readmeOf({ tests: 10, pass: 10, fail: 0, skipped: 0, durationMs: 12 }, qpuCompareOf(), [], 'site')
  assert.match(md, /## Unlock capacity/)
  assert.match(md, /qpuHandleMaskOf/)
  assert.match(md, /qpuViteDoorsOf/)
  const doors = qpuViteDoorsOf()
  assert.ok(doors.length > VE_FACES)
  for (const it of doors) {
    assert.match(site, new RegExp(`\\]\\(${it.link.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\)`), it.link)
    const res = await handleQpuFetch(new Request(`https://${QPU_HOST}${it.link.split('#')[0]}`))
    assert.equal(res.status, 200, it.link)
  }
  const hrefs = markdownHrefsOf(site)
  for (const href of hrefs) {
    const bare = href.split('#')[0] ?? href
    if (!bare.startsWith('/')) continue
    const res = await handleQpuFetch(new Request(`https://${QPU_HOST}${bare}`))
    assert.equal(res.status, 200, href)
  }
})
