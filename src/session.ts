// session — occupancy census: path, alias, kind, MCP names, standing id.
export type OccupancySession = {
  readonly path: string
  readonly alias: string
  readonly kind: string
  readonly tools: readonly string[]
  readonly use: string
}

/** Inner QPU aliases that are not occupancy session doors. */
const INNER_ALIASES: readonly { path: string; alias: string }[] = [
  { path: '/chip', alias: '/merkaba' },
]

/** Hologram occupancy with an HTTP door and alias. Adding a row is occupying a reading. */
const LATTICE_SESSION: readonly OccupancySession[] = [
  { path: '/live', alias: '/now', kind: 'live', tools: ['qpu_live', 'qpu_now'], use: 'live' },
  { path: '/experience', alias: '/involution', kind: 'experience', tools: ['qpu_experience', 'qpu_involution'], use: 'experience' },
  { path: '/events', alias: '/listen', kind: 'events', tools: ['qpu_events', 'qpu_listen'], use: 'events' },
  { path: '/boot', alias: '/netboot', kind: 'boot', tools: ['qpu_boot', 'qpu_netboot'], use: 'boot' },
  { path: '/standing', alias: '/census', kind: 'standing', tools: ['qpu_standing', 'qpu_census'], use: 'standing' },
  { path: '/translator', alias: '/locale', kind: 'translator', tools: ['qpu_translator', 'qpu_locale'], use: 'translator' },
  { path: '/engine', alias: '/docs', kind: 'engine', tools: ['qpu_engine', 'qpu_docs'], use: 'engine' },
  { path: '/worlds', alias: '/build', kind: 'worlds', tools: ['qpu_worlds', 'qpu_build'], use: 'worlds' },
  { path: '/scan', alias: '/parser', kind: 'scan', tools: ['qpu_scan', 'qpu_parser'], use: 'scan' },
  { path: '/trading', alias: '/leap', kind: 'trading', tools: ['qpu_trading', 'qpu_leap'], use: 'trading' },
  { path: '/hardware', alias: '/capacity', kind: 'hardware', tools: ['qpu_hardware', 'qpu_capacity'], use: 'hardware' },
  { path: '/theorems', alias: '/cited', kind: 'theorems', tools: ['qpu_theorems', 'qpu_cited'], use: 'theorems' },
  { path: '/cern', alias: '/lhc', kind: 'cern', tools: ['qpu_cern', 'qpu_lhc'], use: 'cern' },
  { path: '/axioms', alias: '/wings', kind: 'axioms', tools: ['qpu_axioms', 'qpu_wings'], use: 'axioms' },
  { path: '/solutions', alias: '/drift', kind: 'solutions', tools: ['qpu_solutions', 'qpu_drift'], use: 'solutions' },
  { path: '/models', alias: '/intelligence', kind: 'models', tools: ['qpu_models', 'qpu_intelligence'], use: 'models' },
  { path: '/codec', alias: '/pack', kind: 'codec', tools: ['qpu_codec', 'qpu_pack'], use: 'codec' },
  { path: '/intruders', alias: '/guard', kind: 'intruders', tools: ['qpu_intruders', 'qpu_guard'], use: 'intruders' },
]

export const qpuOccupancySessionOf = (): readonly OccupancySession[] => LATTICE_SESSION

export const qpuOccupancySessionHolds = (): boolean => {
  const rows = qpuOccupancySessionOf()
  if (rows.length === 0) return false
  const paths = new Set<string>()
  const uses = new Set<string>()
  const tools = new Set<string>()
  for (const r of rows) {
    if (!r.path.startsWith('/') || !r.alias.startsWith('/') || r.path === r.alias) return false
    if (r.tools.length !== 2 || r.tools[0] === r.tools[1]) return false
    if (paths.has(r.path) || paths.has(r.alias)) return false
    if (uses.has(r.use)) return false
    if (tools.has(r.tools[0]!) || tools.has(r.tools[1]!)) return false
    paths.add(r.path)
    paths.add(r.alias)
    uses.add(r.use)
    tools.add(r.tools[0]!)
    tools.add(r.tools[1]!)
  }
  return true
}

/** Discovery alias pairs that are occupancy must match the session. Inner chip stays /merkaba. */
export const qpuDiscoverySessionGapsOf = (endpoints: Record<string, string>): readonly string[] => {
  const rows = qpuOccupancySessionOf()
  const byPath = new Map(rows.map((r) => [r.path, r.alias]))
  const inner = new Set(INNER_ALIASES.map((r) => r.alias))
  const gaps: string[] = []
  for (const [alias, desc] of Object.entries(endpoints)) {
    if (!desc.startsWith('same reading as ')) continue
    if (inner.has(alias)) continue
    const path = desc.slice('same reading as '.length)
    if (byPath.get(path) !== alias) gaps.push(`${path} ${alias}`)
  }
  return gaps
}
