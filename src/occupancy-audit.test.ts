import { test } from 'node:test'
import assert from 'node:assert/strict'
import { QPU_HOST } from './hologram.js'
import { handleQpuFetch } from './edge.js'
import { qpuMcpToolNames } from './mcp-catalog.js'
import { qpuDiscoveryOf } from './discovery.js'
import { qpuRoutesOf, qpuSeoAuditOf } from './seo.js'
import { QPU_USES, qpuStandingHolds } from './standing.js'

/** Session occupancy that was started and must hold: path, alias, kind, MCP names, standing id. */
const SESSION = [
  { path: '/docs', alias: '/guides', kind: 'docs', tools: ['qpu_docs', 'qpu_guides'], use: 'docs' },
  { path: '/insights', alias: '/trace', kind: 'insights', tools: ['qpu_insights', 'qpu_trace'], use: 'insights' },
  { path: '/message', alias: '/bus', kind: 'message', tools: ['qpu_message', 'qpu_bus'], use: 'message' },
  { path: '/graph', alias: '/nodes', kind: 'graph', tools: ['qpu_graph', 'qpu_nodes'], use: 'graph' },
  { path: '/card', alias: '/deck', kind: 'card', tools: ['qpu_card', 'qpu_deck'], use: 'card' },
  { path: '/animation', alias: '/anim', kind: 'animation', tools: ['qpu_animation', 'qpu_anim'], use: 'animation' },
  { path: '/locales', alias: '/i18n', kind: 'locales', tools: ['qpu_locales', 'qpu_i18n'], use: 'locales' },
  { path: '/library', alias: '/fab', kind: 'library', tools: ['qpu_library', 'qpu_fab'], use: 'library' },
  { path: '/collections', alias: '/sets', kind: 'collections', tools: ['qpu_collections', 'qpu_sets'], use: 'collections' },
  { path: '/roles', alias: '/netrole', kind: 'roles', tools: ['qpu_roles', 'qpu_netrole'], use: 'roles' },
  { path: '/icons', alias: '/glyphs', kind: 'icons', tools: ['qpu_icons', 'qpu_glyphs'], use: 'icons' },
  { path: '/symbols', alias: '/sigils', kind: 'symbols', tools: ['qpu_symbols', 'qpu_sigils'], use: 'symbols' },
  { path: '/games', alias: '/titles', kind: 'games', tools: ['qpu_games', 'qpu_titles'], use: 'games' },
  { path: '/heart', alias: '/pulse', kind: 'heart', tools: ['qpu_heart', 'qpu_pulse'], use: 'heart' },
  { path: '/fonts', alias: '/typeface', kind: 'fonts', tools: ['qpu_fonts', 'qpu_typeface'], use: 'fonts' },
  { path: '/squad', alias: '/lineup', kind: 'squad', tools: ['qpu_squad', 'qpu_lineup'], use: 'squad' },
  { path: '/cdn', alias: '/cache', kind: 'cdn', tools: ['qpu_cdn', 'qpu_cache'], use: 'cdn' },
  { path: '/auth', alias: '/session', kind: 'auth', tools: ['qpu_auth', 'qpu_session'], use: 'auth' },
  { path: '/chat', alias: '/room', kind: 'chat', tools: ['qpu_chat', 'qpu_room'], use: 'chat' },
  { path: '/mail', alias: '/post', kind: 'mail', tools: ['qpu_mail', 'qpu_post'], use: 'mail' },
  { path: '/imagine', alias: '/vision', kind: 'imagine', tools: ['qpu_imagine', 'qpu_vision'], use: 'imagine' },
  { path: '/perf', alias: '/fps', kind: 'perf', tools: ['qpu_perf', 'qpu_fps'], use: 'perf' },
  { path: '/audit', alias: '/ledger', kind: 'ledger', tools: ['qpu_ledger', 'qpu_books'], use: 'ledger' },
  { path: '/uuidna', alias: '/kernel', kind: 'kernel', tools: ['qpu_uuidna', 'qpu_kernel'], use: 'kernel' },
  { path: '/next', alias: '/canary', kind: 'next', tools: ['qpu_next', 'qpu_canary'], use: 'next' },
  { path: '/radio', alias: '/broadcast', kind: 'radio', tools: ['qpu_radio', 'qpu_broadcast'], use: 'radio' },
  { path: '/calc', alias: '/compute', kind: 'calc', tools: ['qpu_calc', 'qpu_compute'], use: 'calc' },
  { path: '/involute', alias: '/gear', kind: 'involute', tools: ['qpu_involute', 'qpu_gear'], use: 'involute' },
  { path: '/life', alias: '/creature', kind: 'life', tools: ['qpu_life', 'qpu_creature'], use: 'life' },
  { path: '/linux', alias: '/uname', kind: 'linux', tools: ['qpu_linux', 'qpu_uname'], use: 'linux' },
  { path: '/gold', alias: '/ore', kind: 'gold', tools: ['qpu_gold', 'qpu_ore'], use: 'gold' },
  { path: '/analyze', alias: '/probe', kind: 'analyze', tools: ['qpu_analyze', 'qpu_probe'], use: 'analyze' },
  { path: '/research', alias: '/lab', kind: 'research', tools: ['qpu_research', 'qpu_lab'], use: 'research' },
  { path: '/measure', alias: '/gauge', kind: 'measure', tools: ['qpu_measure', 'qpu_gauge'], use: 'measure' },
  { path: '/i', alias: '/iota', kind: 'i', tools: ['qpu_i', 'qpu_iota'], use: 'i' },
  { path: '/install', alias: '/iso', kind: 'os', tools: ['qpu_os', 'qpu_iso'], use: 'os' },
] as const

test('SEO audit is clean after the occupancy session', () => {
  const audit = qpuSeoAuditOf()
  assert.equal(audit.ok, true, JSON.stringify(audit.gaps))
  assert.equal(qpuStandingHolds(), true)
  const paths = new Set(qpuRoutesOf().map((r) => r.path))
  for (const row of SESSION) {
    assert.ok(paths.has(row.path), row.path)
    assert.ok(paths.has(row.alias), row.alias)
  }
})

test('session occupancy doors, aliases, MCP tools, standing uses, and discovery hold', async () => {
  const names = qpuMcpToolNames()
  const uses = new Set(QPU_USES.map((u) => u.id))
  const disc = qpuDiscoveryOf(`https://${QPU_HOST}`)
  for (const row of SESSION) {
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
  }
  assert.ok(names.includes('qpu_audit'))
})
