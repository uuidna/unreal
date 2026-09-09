import { test } from 'node:test'
import assert from 'node:assert/strict'
import { QPU_HOST, VE_FACES } from './hologram.js'
import { LEAN_HOST, occupancyHardwareFilesOf, occupancyHardwareKeysOf, occupancyQuantumVisualOf, occupancyStandingFilesOf, occupancyStandingLeadsOf, qpuStandingFilesOf, qpuStandingHolds, qpuStandingOf, qpuUnrealStandingHolds, qpuUnrealStandingOf, standingByFileOf } from './standing.js'
import { qpuSidebarOf } from './chrome.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'

test('standing splits by axiom file; every file is .lean; holds', () => {
  assert.equal(qpuStandingHolds(), true)
  const files = qpuStandingFilesOf()
  assert.ok(files.length >= 2)
  assert.ok(files.every((f) => f.endsWith('.lean')))
  assert.ok(files.includes('Qpu.lean'))
  assert.ok(files.includes('Clay.lean'))
  assert.ok(files.includes('Quantum.lean'))
  assert.ok(occupancyHardwareFilesOf().includes('Quantum.lean'))
  assert.ok(occupancyHardwareKeysOf().includes('n_qubit_dimension'))
  assert.equal(occupancyQuantumVisualOf().file, 'Quantum.lean')
  const qpu = standingByFileOf('Qpu.lean')
  assert.equal(qpu.length, 1)
  assert.ok(qpu[0]!.theorems.length >= 1)
  assert.equal(qpu[0]!.href, `${LEAN_HOST}/Qpu.lean`)
  const scoped = qpuStandingOf({ file: 'Qpu', role: 'is' })
  assert.deepEqual(scoped.files, ['Qpu.lean'])
  assert.ok(scoped.standing.every((s) => s.file === 'Qpu.lean' && s.role === 'is'))
})

test('paper sidebar groups standing by axiom file', () => {
  const side = qpuSidebarOf('/paper')
  const files = qpuStandingFilesOf()
  const groups = side.filter((g) => g.text.endsWith('.lean'))
  assert.equal(groups.length, files.length)
  assert.ok(groups.every((g) => g.items.length > 0))
  assert.ok(groups[0]!.items[0]!.link.startsWith('https://uuidna.com/theorem/'))
})

test('GET /standing and /census and MCP qpu_standing match; /paper stays the overview', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/standing`))
  assert.equal(res.status, 200)
  const body = await res.json() as {
    files: string[]
    byFile: { file: string }[]
    kind: string
    holds: boolean
    format: { proof: string; file: string }
    quantum: { file: string; merge: boolean }
    leads: { key: string; file: string }[]
    lines: unknown[]
    derived: string
    traitors: { keys: string[]; files: string[] }
  }
  assert.equal(body.kind, 'standing')
  assert.equal(body.holds, true)
  assert.equal(body.derived, 'lean')
  assert.deepEqual(body.traitors, { keys: [], files: [] })
  assert.ok(body.files.includes('Qpu.lean'))
  assert.equal(body.byFile.length, body.files.length)
  assert.equal(body.format.proof, 'https')
  assert.equal(body.format.file, '.lean')
  assert.equal(body.quantum.file, 'Quantum.lean')
  assert.equal(body.quantum.merge, true)
  assert.equal(body.leads[0]!.file, 'Quantum.lean')
  assert.ok(body.lines.length >= VE_FACES)
  assert.equal(body.lines.length, body.leads.length)
  assert.equal(qpuUnrealStandingHolds(), true)
  assert.equal(occupancyStandingLeadsOf()[0]!.file, 'Quantum.lean')
  assert.equal(occupancyStandingFilesOf()[0], 'Quantum.lean')
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/census`))
  assert.equal(alias.status, 200)
  assert.equal((await alias.json() as { kind: string }).kind, 'standing')
  const paper = await handleQpuFetch(new Request(`https://${QPU_HOST}/paper`))
  assert.equal(paper.status, 200)
  assert.notEqual((await paper.json() as { kind?: string }).kind, 'standing')
  const mcp = await qpuMcpCall('qpu_standing', { file: 'Qpu.lean' }) as { files: string[] }
  assert.deepEqual(mcp.files, ['Qpu.lean'])
  const named = await qpuMcpCall('qpu_census', {}) as { kind: string }
  assert.equal(named.kind, 'standing')
})

test('chrome does not let /census steal /cdn; startsWith /ce is refused', () => {
  assert.equal('/cdn'.startsWith('/census'), false)
  assert.equal('/census'.startsWith('/cdn'), false)
  assert.equal('/cited'.startsWith('/census'), false)
  assert.equal('/census'.startsWith('/ce'), true)
  assert.equal(qpuSidebarOf('/standing')[0]!.items.length, VE_FACES)
  assert.equal(qpuSidebarOf('/census')[0]!.items.length, VE_FACES)
})
