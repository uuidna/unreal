import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HEXBIT_BITS, QPU_HOST, QPU_SHADCN_RAYS, RAYS, TRINITY, qpuSeatOf, qpuTwoNOf } from './hologram.js'
import { UNREAL_FOLD_HABITS, qpuUnrealSolutionsHolds, qpuUnrealSolutionsOf } from './solutions.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpCall } from './mcp-catalog.js'
import { qpuSidebarOf } from './chrome.js'

test('uuidna involutes error correction from harmonic perspective; drift explained by theorem/axiom ratios', () => {
  const s = qpuUnrealSolutionsOf()
  assert.equal(s.kind, 'solutions')
  assert.equal(s.software, 'uuidna')
  assert.equal(s.perspective, 'harmonic')
  assert.equal(s.correction, 'error')
  assert.equal(s.involute, true)
  assert.equal(s.entropy.harmony, true)
  assert.equal(s.drift.explained, true)
  assert.equal(s.drift.rows, 0)
  assert.equal(s.drift.by, 'theorem/axiom ratio')
  assert.equal(s.cancer.forming, false)
  assert.equal(s.cancer.person, false)
  assert.equal(s.cancer.kind, 'code')
  assert.equal(UNREAL_FOLD_HABITS.length, RAYS)
  assert.equal(s.habits.length, RAYS)
  assert.ok(s.habits.every((h) => h.heals === true && h.rung === QPU_SHADCN_RAYS[h.ray]))
  assert.equal(s.heading, 'inner')
  assert.equal(s.temperature.morph, 0)
  assert.equal(s.speed.holds, true)
  assert.equal(s.derived, 'lean')
  assert.deepEqual(s.traitors, [])
  assert.equal(s.harmonic.n, RAYS)
  assert.equal(s.harmonic.k, HEXBIT_BITS)
  assert.equal(s.harmonic.parity, TRINITY)
  assert.equal(s.harmonic.codewords * s.harmonic.sphere, s.harmonic.space)
  assert.equal(s.harmonic.space, qpuTwoNOf(RAYS))
  assert.equal(s.ratio.per * s.ratio.axioms + s.ratio.rest, s.ratio.theorems)
  assert.equal(s.seat, qpuSeatOf().seat)
  assert.equal(s.hardware, 'any')
  assert.equal(s.binds, false)
  assert.equal(new URL(s.streaming.href).pathname, '/solutions')
  assert.equal(s.quantum.file, 'Quantum.lean')
  assert.equal(s.quantum.merge, true)
  assert.equal(s.quantum.interact, true)
  assert.equal(s.format.proof, 'https')
  assert.equal(s.format.file, '.lean')
  assert.equal(s.leads.length, s.ratio.theorems)
  assert.equal(s.wings.length, s.ratio.axioms)
  assert.equal(s.leads[0]!.file, 'Quantum.lean')
  assert.equal(s.wings[0]!.file, 'Quantum.lean')
  assert.ok(s.lines.length > s.ratio.axioms)
  assert.ok(s.leads.some((row) => row.key === 'publish_gate_is_conjunction'))
  assert.equal(qpuUnrealSolutionsHolds(s), true)
})

test('GET /solutions and /drift and MCP qpu_solutions match; chrome does not steal /solids', async () => {
  const res = await handleQpuFetch(new Request(`https://${QPU_HOST}/solutions`))
  assert.equal(res.status, 200)
  const body = await res.json() as { kind: string; holds: boolean; software: string; drift: { explained: boolean } }
  assert.equal(body.kind, 'solutions')
  assert.equal(body.holds, true)
  assert.equal(body.software, 'uuidna')
  assert.equal(body.drift.explained, true)
  const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}/drift`))
  assert.equal(alias.status, 200)
  assert.equal((await alias.json() as { kind: string }).kind, 'solutions')
  const mcp = await qpuMcpCall('qpu_solutions', {}) as { involute: boolean; ratio: { theorems: number } }
  assert.equal(mcp.involute, true)
  assert.ok(mcp.ratio.theorems > 0)
  const named = await qpuMcpCall('qpu_drift', {}) as { kind: string }
  assert.equal(named.kind, 'solutions')
  assert.equal('/solids'.startsWith('/solutions'), false)
  assert.equal('/solutions'.startsWith('/solids'), false)
  assert.equal(qpuSidebarOf('/solutions')[0]!.items.length > 0, true)
})
