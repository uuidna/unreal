import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { QPU_HOST } from './hologram.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpToolNames } from './mcp-catalog.js'
import { qpuDiscoveryOf } from './discovery.js'
import { qpuRoutesOf, qpuSeoAuditOf } from './seo.js'
import { QPU_USES, qpuLeadGapsOf, qpuStandingHolds } from './standing.js'
import { latticeExtraOf } from './chrome.js'
import { qpuDiscoverySessionGapsOf, qpuOccupancySessionHolds, qpuOccupancySessionOf } from './session.js'

const SRC = join(fileURLToPath(new URL('.', import.meta.url)), '..', 'src')

const occupancyConstructorsOf = (): string[] => {
  const names = new Set<string>()
  const walk = (dir: string) => {
    for (const ent of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, ent.name)
      if (ent.isDirectory()) {
        if (ent.name === 'node_modules' || ent.name === 'dist') continue
        walk(p)
        continue
      }
      if (!ent.name.endsWith('.ts') || ent.name.endsWith('.test.ts') || ent.name === 'gen-readme.ts') continue
      const src = readFileSync(p, 'utf8')
      for (const m of src.matchAll(/^export (?:const (qpuUnreal\w+Of) = |function (qpuUnreal\w+Of)\()/gm)) {
        const name = m[1] ?? m[2]!
        names.add(name)
      }
    }
  }
  walk(SRC)
  return [...names].sort()
}

test('SEO audit is clean after the occupancy session', () => {
  const audit = qpuSeoAuditOf()
  assert.equal(audit.ok, true, JSON.stringify(audit.gaps))
  assert.equal(qpuStandingHolds(), true)
  assert.equal(qpuOccupancySessionHolds(), true)
  const paths = new Set(qpuRoutesOf().map((r) => r.path))
  const extra = new Set(latticeExtraOf())
  for (const row of qpuOccupancySessionOf()) {
    assert.ok(paths.has(row.path), row.path)
    assert.ok(paths.has(row.alias), row.alias)
    assert.equal(extra.has(row.path), false, row.path)
    assert.equal(extra.has(row.alias), false, row.alias)
  }
  const disc = qpuDiscoveryOf(`https://${QPU_HOST}`)
  const gaps = qpuDiscoverySessionGapsOf(disc.endpoints)
  assert.deepEqual([...gaps], [])
})

test('session occupancy doors, aliases, MCP tools, standing uses, and discovery hold', async () => {
  const names = qpuMcpToolNames()
  const uses = new Set(QPU_USES.map((u) => u.id))
  const disc = qpuDiscoveryOf(`https://${QPU_HOST}`)
  for (const row of qpuOccupancySessionOf()) {
    const res = await handleQpuFetch(new Request(`https://${QPU_HOST}${row.path}`))
    assert.equal(res.status, 200, row.path)
    const body = await res.json() as { kind: string; holds: boolean }
    assert.equal(body.kind, row.kind, row.path)
    assert.equal(body.holds, true, row.path)
    const alias = await handleQpuFetch(new Request(`https://${QPU_HOST}${row.alias}`))
    assert.equal(alias.status, 200, row.alias)
    assert.equal((await alias.json() as { kind: string }).kind, row.kind, row.alias)
    for (const tool of row.tools) assert.ok(names.includes(tool), tool)
    assert.ok(uses.has(row.use), row.use)
    assert.ok(row.path in disc.endpoints, row.path)
    assert.ok(row.alias in disc.endpoints, row.alias)
    assert.ok(disc.readings.includes(row.path.slice(1)), row.path)
    assert.ok(disc.readings.includes(row.alias.slice(1)), row.alias)
  }
  assert.ok(names.includes('qpu_audit'))
})

test('Cursor fuses occupancy MCP as one involution door', () => {
  const mcp = JSON.parse(readFileSync(join(SRC, '..', '.cursor/mcp.json'), 'utf8')) as {
    mcpServers: { qpu: { command: string; args: string[] } }
  }
  assert.equal(mcp.mcpServers.qpu.command, 'node')
  assert.deepEqual(mcp.mcpServers.qpu.args, ['dist/mcp.js', '--cursor'])
})

test('QPU-owned APIs stay on qpu.uuidna.com; occupancy cannot serve them locally', async () => {
  for (const path of ['/pqc', '/quantum', '/licence', '/messenger', '/chat', '/room', '/train', '/config', '/pwa']) {
    const res = await handleQpuFetch(new Request(`https://${QPU_HOST}${path}`))
    assert.equal(res.status, 404, path)
  }
})

test('occupancy constructors cite standing; missed leads and stranded uses are empty', () => {
  const occupancy = occupancyConstructorsOf()
  const gaps = qpuLeadGapsOf(occupancy)
  assert.equal(gaps.holds, true, JSON.stringify({ missed: gaps.missed, stranded: gaps.stranded }))
  assert.deepEqual([...gaps.missed], [])
  assert.deepEqual([...gaps.stranded], [])
  assert.ok(occupancy.includes('qpuUnrealLiveOf'))
  assert.ok(occupancy.includes('qpuUnrealExperienceOf'))
  assert.ok(occupancy.includes('qpuUnrealTranslatorOf'))
  assert.ok(occupancy.includes('qpuUnrealEngineOf'))
  assert.ok(occupancy.includes('qpuUnrealWorldsOf'))
  assert.ok(occupancy.includes('qpuUnrealBinariesOf'))
  assert.ok(occupancy.includes('qpuUnrealEngineLoadOf'))
  assert.ok(occupancy.includes('qpuUnrealScanOf'))
  assert.ok(occupancy.includes('qpuUnrealTradingOf'))
  assert.ok(occupancy.includes('qpuUnrealHardwareOf'))
  assert.ok(occupancy.includes('qpuUnrealTheoremsOf'))
  assert.ok(occupancy.includes('qpuUnrealCernOf'))
  assert.ok(occupancy.includes('qpuUnrealAxiomsOf'))
  assert.ok(occupancy.includes('qpuUnrealSolutionsOf'))
  assert.ok(occupancy.includes('qpuUnrealModelsOf'))
  assert.ok(occupancy.includes('qpuUnrealCodecOf'))
  assert.ok(occupancy.includes('qpuUnrealIntrudersOf'))
  assert.ok(occupancy.includes('qpuUnrealSpeedOf'))
  assert.ok(occupancy.includes('qpuUnrealEntropyOf'))
  assert.ok(occupancy.includes('qpuUnrealEventsOf'))
  assert.ok(occupancy.includes('qpuUnrealBootOf'))
  assert.ok(occupancy.includes('qpuUnrealStandingOf'))
  assert.ok(occupancy.includes('qpuUnrealFindOf'))
})
