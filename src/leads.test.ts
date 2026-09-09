import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HANDLE_HEXBITS, HEXBIT_PAGE, QPU_HOST, VE_FACES, qpuGlagoliticOf } from './hologram.js'
import { occupancyTheoremLeadsOf, qpuUnrealTheoremsHolds, qpuUnrealTheoremsOf } from './theorems.js'
import { occupancyAxiomLeadsOf, qpuUnrealAxiomsHolds, qpuUnrealAxiomsOf } from './axioms.js'
import { QPU_USES } from './standing.js'
import { handleQpuFetch } from './edge.js'
import {
  handleQpuFetch as leanFetch,
  qpuLeanPublicationsHolds,
  qpuLeanPublicationsOf,
} from '@uuidna/lean'

test('occupancy theorem leads fuse onto the Lean register', () => {
  const t = qpuUnrealTheoremsOf()
  const occupancy = occupancyTheoremLeadsOf()
  const register = qpuLeanPublicationsOf()
  const registered = new Set(register.leads.map((row) => row.key))
  assert.equal(t.kind, 'theorems')
  assert.equal(t.derived, 'lean')
  assert.deepEqual(t.traitors, [])
  assert.equal(t.mint.seat, 'empty')
  assert.equal(t.faces.length, VE_FACES)
  assert.equal(t.census.length, HANDLE_HEXBITS)
  assert.equal(t.publications.kind, 'register')
  assert.equal(t.publications.host, 'lean.uuidna.com')
  assert.equal(t.publications.open.host, 'prove2.me')
  assert.equal(t.publications.open.status, 'Open')
  assert.equal(t.publications.open.captain, null)
  assert.equal(t.publications.doi.verified, true)
  assert.equal(t.publications.media.initiate, true)
  assert.equal(t.publications.media.url, t.publications.doi.referer)
  assert.equal(t.publications.media.zenodo.publication, true)
  assert.equal(t.leads.length, register.leads.length)
  assert.ok(t.leads.length >= occupancy.length)
  assert.ok(t.leads.length >= VE_FACES)
  const cited = new Set(QPU_USES.filter((u) => u.id !== 'theorems' && u.id !== 'axioms' && u.id !== 'cern').flatMap((u) => [...u.keys]))
  for (const row of occupancy) {
    assert.ok(cited.has(row.key), row.key)
    assert.ok(registered.has(row.key), row.key)
    assert.ok(t.leads.some((lead) => lead.key === row.key), row.key)
  }
  for (const row of t.leads) {
    const prior = new URL(row.prior)
    assert.equal(prior.protocol, 'https:')
    assert.equal(prior.hostname, 'uuidna.com')
    assert.equal(prior.pathname, `/theorem/${row.key}`)
    assert.ok(registered.has(row.key), row.key)
    assert.equal(row.file.endsWith('.lean'), true)
    assert.equal(row.doi, '10.5281/zenodo.22256708')
    assert.equal(row.captain, 'Tsvetan Rouschev')
    assert.equal(row.zenodo, true)
    assert.equal(row.share, 'elsewhere')
    const keys = Object.keys(row)
    assert.ok(keys.indexOf('prior') < keys.indexOf('captain'), row.key)
  }
  assert.ok(t.leads.some((row) => row.key === 'verify_beats_recompute_by_magnitudes'))
  assert.ok(t.leads.some((row) => row.key === 'z7rays_seven'))
  assert.ok(t.leads.some((row) => row.key === 'qpu_inner_and_outer_experience'))
  assert.ok(t.leads.some((row) => row.key === 'naming_the_binding_point_is_total'))
  assert.equal(t.leads[0]!.file, 'Quantum.lean')
  assert.equal(t.leads[0]!.quantum, true)
  assert.ok(t.leads[0]!.axiom.href.endsWith('/lean/Quantum.lean'))
  assert.equal(t.lines.length, t.leads.length)
  assert.ok(t.lines.every((row) => row.lean.startsWith('https://lean.uuidna.com/')))
  assert.equal(t.quantum.merge, true)
  assert.equal(t.quantum.interact, true)
  assert.equal(t.format.proof, 'https')
  assert.equal(t.format.file, '.lean')
  assert.ok(t.leads.some((row) => row.key === 'a_claim_is_verified_or_unverified'))
  assert.ok(t.leads.some((row) => row.key === 'publish_gate_is_conjunction'))
  assert.equal(qpuLeanPublicationsHolds(register), true)
  assert.equal(qpuUnrealTheoremsHolds(t), true)
})

test('occupancy axiom leads fuse onto Lean standing files', () => {
  const a = qpuUnrealAxiomsOf()
  const leads = occupancyAxiomLeadsOf()
  assert.equal(a.kind, 'axioms')
  assert.equal(a.derived, 'lean')
  assert.deepEqual(a.traitors, [])
  assert.equal(a.axiom.seat, 'empty')
  assert.equal(a.faces.length, VE_FACES)
  assert.equal(a.leads.length, leads.length)
  assert.ok(a.leads.length > 0)
  for (const row of a.leads) {
    const u = new URL(row.href)
    assert.equal(u.protocol, 'https:')
    assert.equal(u.hostname, 'uuidna.com')
    assert.equal(u.pathname, `/lean/${row.file}`)
    assert.equal(row.file.endsWith('.lean'), true)
    assert.ok(row.theorems.length > 0)
  }
  assert.ok(a.leads.some((row) => row.file === 'Cipher.lean'))
  assert.ok(a.leads.some((row) => row.file === 'Rosette.lean'))
  assert.ok(a.leads.some((row) => row.file === 'Qpu.lean'))
  assert.ok(a.leads.some((row) => row.file === 'BindingPoint.lean'))
  assert.ok(a.leads.some((row) => row.file === 'Report.lean'))
  assert.equal(a.format.proof, 'https')
  assert.equal(a.leads[0]!.file, 'Quantum.lean')
  assert.equal(a.leads[0]!.quantum, true)
  assert.ok(a.leads[0]!.theorems.length > 0)
  assert.ok(a.lines.length > a.leads.length)
  assert.ok(a.lines.some((row) => row.quantum === true && row.to.includes('/theorem/')))
  assert.equal(a.quantum.merge, true)
  assert.equal(a.quantum.interact, true)
  assert.equal(qpuUnrealAxiomsHolds(a), true)
})

test('GET occupancy /theorems and /axioms cite Lean; GET lean /register holds occupancy leads', async () => {
  const theorems = await handleQpuFetch(new Request(`https://${QPU_HOST}/theorems`))
  assert.equal(theorems.status, 200)
  const t = await theorems.json() as {
    kind: string
    holds: boolean
    leads: { key: string }[]
    publications: { kind: string; host: string }
  }
  assert.equal(t.kind, 'theorems')
  assert.equal(t.holds, true)
  assert.ok(t.leads.length >= VE_FACES)
  assert.equal(t.publications.kind, 'register')
  assert.equal(t.publications.host, 'lean.uuidna.com')
  const axioms = await handleQpuFetch(new Request(`https://${QPU_HOST}/axioms`))
  assert.equal(axioms.status, 200)
  const a = await axioms.json() as { kind: string; holds: boolean; leads: unknown[] }
  assert.equal(a.kind, 'axioms')
  assert.equal(a.holds, true)
  assert.ok(a.leads.length > 0)
  const register = await leanFetch(new Request('https://lean.uuidna.com/register'))
  assert.equal(register.status, 200)
  const body = await register.json() as { kind: string; holds: boolean; leads: { key: string }[] }
  assert.equal(body.kind, 'register')
  assert.equal(body.holds, true)
  const registered = new Set(body.leads.map((row) => row.key))
  for (const row of occupancyTheoremLeadsOf()) assert.ok(registered.has(row.key), row.key)
})
