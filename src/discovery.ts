// discovery — the well-known document. Shared by the worker and the MCP catalog (one source).
import { DONATE_URL, QPU_HOST, donateUrl } from './hologram.js'
import { qpuOccupancySessionOf } from './session.js'

const CORE_READINGS = [
  'seat', 'width', 'hologram', 'chip', 'merkaba',
  'metrics', 'speed', 'fractal', 'scale', 'og',
  'nav', 'sidebar', 'search', 'superpositions', 'gateways', 'bindings', 'environment', 'widgets',
] as const

const occupancyReadingsOf = (): readonly string[] => {
  const seen = new Set<string>()
  const out: string[] = []
  const push = (name: string) => {
    if (!name || seen.has(name)) return
    seen.add(name)
    out.push(name)
  }
  for (const n of CORE_READINGS) push(n)
  for (const r of qpuOccupancySessionOf()) {
    push(r.path.replace(/^\//, ''))
    push(r.alias.replace(/^\//, ''))
  }
  return out
}

export const qpuDiscoveryOf = (origin: string) => ({
  worker: 'uuidna-unreal',
  host: QPU_HOST,
  origin,
  donate: donateUrl(origin),
  wallet: DONATE_URL,
  mcp: `${origin}/mcp`,
  readings: occupancyReadingsOf(),
  endpoints: {
    '/': 'Unreal occupancy of the inner QPU, environment auto-recognized and fused',
    '/seat': 'LANES QPU — empty chip; environment still fused',
    '/width': 'BindingPoint pentagram — CPU GPU RAM CACHE STORAGE',
    '/hologram': 'octet planes; HTML is fourteen labeled VE faces',
    '/chip': 'novelty chip — two 7-ray rosettes fused at 0, CPU/GPU self-balance',
    '/merkaba': 'same reading as /chip',
    '/experience': 'inner and outer rotors — one involution',
    '/involution': 'same reading as /experience',
    '/live': 'occupancy now — k walks fourteen VE faces',
    '/now': 'same reading as /live',
    '/metrics': 'formula vs peer, every row must match',
    '/speed': 'speed from capacity fusing entropy in harmony; verify beats recompute by magnitudes',
    '/fractal': 'fused pentagram · hologram · fourteen faces · all serverless',
    '/scale': 'peers + native transports + serverless lanes',
    '/og': 'hero Open Graph constructor — 1200×630',
    '/og.svg': 'hero Open Graph card — same pentagram as the homepage',
    '/sse': 'server-sent events of scale and live occupancy',
    '/ws': 'WebSocket — MCP JSON-RPC or {op}',
    '/peers': 'sandbox HTTP origins — licence host plus named fuse domains',
    '/nav': 'nav computed upon request',
    '/sidebar': 'sidebar computed upon request (?path=)',
    '/search': 'deep site analysis of every licensed host; constructors only (?q=&site=&kind=)',
    '/superpositions': 'fourteen VE faces with referer, door, angles',
    '/gateways': 'fourteen VE-face neighbours are capacity gateways — every handle bit is a usable mask',
    '/widgets': 'licensed-site chrome — UUID streams only; payload off; fourteen Glagolitic glyphs and one empty center',
    '/bindings': 'src/bindings/* — every provider fused; drivers auto-recognize env',
    '/providers': 'cloudflare google aws azure ibm oracle hardware arch',
    '/environment': 'always fused: host + bound drivers + empty chip',
    '/standing': 'Unreal standing — Lean keys split by axiom file; census empty',
    '/census': 'same reading as /standing',
    '/theorems': 'occupancy of Lean theorems — fourteen fused inner-QPU keys; mint empty',
    '/cited': 'same reading as /theorems',
    '/cern': 'occupancy of Lean CERN — fourteen named CERN HTTPS APIs; leads are the Lean register fused onto INSPIRE; mint empty',
    '/lhc': 'same reading as /cern',
    '/axioms': 'occupancy of Lean axioms — fourteen standing wings; axiom empty',
    '/wings': 'same reading as /axioms',
    '/solutions': 'uuidna involutes error correction from the harmonic perspective; drift explained by Lean theorem/axiom ratios',
    '/drift': 'same reading as /solutions',
    '/models': 'uuidna intelligence versus live AI, quantum, and hardware APIs; comparisons use only live API data',
    '/intelligence': 'same reading as /models',
    '/codec': 'lossless hexbit pack and unpack on every occupancy door and axiom wing',
    '/pack': 'same reading as /codec',
    '/intruders': 'hexbit page detector; sixteen folded bytes; named traitors are artifact forgeries',
    '/guard': 'same reading as /intruders',
    '/events': 'Unreal events — fourteen UI event kinds; listen empty',
    '/listen': 'same reading as /events',
    '/boot': 'Unreal boot — eight Alpine ISAs times trinity parts; netboot empty',
    '/netboot': 'same reading as /boot',
    '/translator': 'Unreal translator — fourteen cultures and fourteen programming languages; string empty',
    '/locale': 'same reading as /translator',
    '/engine': 'Unreal Engine occupancy — Building Virtual Worlds, Programming with C++, Reflection System; compile empty',
    '/docs': 'same reading as /engine',
    '/worlds': 'Unreal worlds occupancy — fourteen faces on serverless ops; compile empty; hardware any',
    '/build': 'same reading as /worlds',
    '/scan': 'RealityScan occupancy — seven named Epic HTTPS features; paRSer involutes Remote Command; compile empty',
    '/parser': 'same reading as /scan',
    '/trading': 'occupancy of fused trading books — fourteen VE faces; uuidna sun moon calendar; quotes empty',
    '/leap': 'same reading as /trading',
    '/hardware': 'occupancy of every named ISA and hardware point — qpu os games apps run on all of them; HTML at hardware.uuidna.com',
    '/capacity': 'same reading as /hardware',
    '/sitemap.xml': 'constructor sitemap',
    '/robots.txt': 'Allow / and Sitemap',
    '/mcp': 'JSON-RPC MCP (GET discovery, POST tools/call)',
    '/.well-known/qpu.json': 'this document',
    '/.well-known/mcp.json': 'MCP discovery',
  },
})
