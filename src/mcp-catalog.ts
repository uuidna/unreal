// mcp-catalog — ONE tool list. Stdio and HTTP subtract nothing: every tool is Workers-safe.
import { donateUrl, qpuChipOf, qpuFacesOf, qpuGatewaysOf, qpuHologramOf, qpuMachineOf, qpuMerkabaOf, qpuSeatOf, qpuSuperpositionsOf, qpuTokensOf, qpuWidthOf } from './hologram.js'
import { qpuChromeOf, qpuNavOf, qpuSearchOf, qpuSidebarOf } from './chrome.js'
import { qpuCompareHolds, qpuCompareOf, qpuUnrealSpeedOf } from './metrics.js'
import { qpuDiscoveryOf } from './discovery.js'
import { qpuStandingOf, qpuUnrealStandingOf } from './standing.js'
import { qpuEventOf, qpuUnrealEventsOf } from './events.js'
import { qpuUnrealLiveOf } from './live.js'
import { qpuUnrealExperienceOf } from './experience.js'
import { QPU_BOOT_ARCHES, qpuBootHarvestOf, qpuUnrealBootOf } from './boot.js'
import { qpuUnrealTranslatorOf } from './translator.js'
import { qpuUnrealEngineOf, qpuUnrealWorldsOf } from './engine.js'
import { qpuUnrealScanOf } from './scan.js'
import { qpuUnrealTradingOf } from './trading.js'
import { qpuUnrealHardwareOf } from './hardware.js'
import { qpuUnrealTheoremsOf } from './theorems.js'
import { qpuUnrealCernOf } from './cern.js'
import { qpuUnrealAxiomsOf } from './axioms.js'
import { qpuUnrealSolutionsOf } from './solutions.js'
import { qpuUnrealModelsOf } from './models.js'
import { qpuUnrealCodecOf } from './codec.js'
import { qpuUnrealIntrudersOf } from './intruders.js'
import { qpuWidgetsOf } from './widgets.js'
import {
  qpuRobotsTxtOf, qpuRoutesOf, qpuSeoAuditOf, qpuSeoOf, qpuSitemapOf, qpuSitemapXmlOf,
} from './seo.js'
import { QPU_HOST } from './hologram.js'
import { qpuBindingsOf, qpuDrive, qpuProvidersOf, qpuRecognizeOf } from './bindings/index.js'
import type { QpuEnv } from './bindings/env.js'

export interface McpTool {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  run: (args: Record<string, unknown>, env?: QpuEnv) => unknown | Promise<unknown>
}

const str = (v: unknown, d = ''): string => (v == null ? d : String(v))
const num = (v: unknown): number | undefined => {
  if (v == null || v === '') return undefined
  const n = Number(v)
  return n === n ? n : undefined
}

const tools: McpTool[] = [
{
    name: 'qpu_seat',
    description: 'Empty QPU seat. Returns {name,seat,admits}.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuSeatOf(),
  },
{
    name: 'qpu_width',
    description: 'BindingPoint pentagram. Returns {points,pentagram,binds}.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuWidthOf(),
  },
{
    name: 'qpu_hologram',
    description: 'Sealed hologram planes. Returns foundation debit credit pentagram fold octet veFaces seal.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuHologramOf(),
  },
{
    name: 'qpu_chip',
    description: 'Novelty chip: two 7-ray rotors, merkaba vertices, CPU/GPU balance. Hardware lane empty.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuChipOf(),
  },
{
    name: 'qpu_merkaba',
    description: 'Two tetrahedra and two counter-rotating 7-ray rosettes fused at 0.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuMerkabaOf(),
  },
{
    name: 'qpu_faces',
    description: 'Fourteen VE faces and through-void opposites. Returns [{face,opposite}].',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuFacesOf(),
  },
{
    name: 'qpu_superpositions',
    description: 'Fourteen VE faces. Each has a referer, door, and perspective angles. Optional {face}.',
    inputSchema: { type: 'object', properties: { face: { type: 'integer' } } },
    run: (a) => {
      const all = qpuSuperpositionsOf()
      const f = num(a.face)
      if (f === undefined) return all
      return all[f] ?? { error: 'no such face', face: f }
    },
  },
{
    name: 'qpu_tokens',
    description: 'Hologram CSS tokens. Returns {--qpu-*}. VitePress --vp-* bind to these.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuTokensOf(),
  },
{
    name: 'qpu_proofs',
    description: 'Constructor census. Returns {concept,work,complete}.',
    inputSchema: { type: 'object', properties: {} },
    run: async () => {
      const { qpuProofsOf } = await import('./proofs.js')
      return qpuProofsOf()
    },
  },
{
    name: 'qpu_speed',
    description: 'Speed from capacity fusing entropy in harmony. Verify beats recompute by magnitudes. Optional {rounds}. Hardware any.',
    inputSchema: {
      type: 'object',
      properties: { rounds: { type: 'integer' } },
    },
    run: (a) => qpuUnrealSpeedOf(num(a.rounds)),
  },
{
    name: 'qpu_metrics',
    description: 'Formula vs peer. Neighbour gateways, handle-bit masks, 2^n amplitudes. Returns {compare,holds}.',
    inputSchema: { type: 'object', properties: {} },
    run: () => ({ compare: qpuCompareOf(), holds: qpuCompareHolds() }),
  },
{
    name: 'qpu_gateways',
    description: 'Fourteen VE-face neighbours are capacity gateways. Every handle bit is a usable mask. When never.',
    inputSchema: { type: 'object', properties: {} },
    run: () => ({ gateways: qpuGatewaysOf(), neighbours: qpuFacesOf().length }),
  },
{
    name: 'qpu_nav',
    description: 'Nav computed upon request from the hologram.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuNavOf(),
  },
{
    name: 'qpu_sidebar',
    description: 'Sidebar for {path}. Face paths list referer, door, and angles.',
    inputSchema: { type: 'object', properties: { path: { type: 'string' } } },
    run: (a) => qpuSidebarOf(str(a.path, '/')),
  },
{
    name: 'qpu_search',
    description: 'Deep-analyze every licensed site in the hologram index for {q}. Optional {site} {kind} filters. Constructors only, never a crawl. Returns {q,hits,analyzed}. GET /engine stays Pixel Streaming.',
    inputSchema: { type: 'object', properties: { q: { type: 'string' }, site: { type: 'string' }, kind: { type: 'string' } }, required: ['q'] },
    run: (a) => qpuSearchOf(str(a.q), { site: str(a.site) || undefined, kind: str(a.kind) || undefined }),
  },
{
    name: 'qpu_chrome',
    description: 'Nav, sidebar, search, and always-on scale/speed/temperature direction for {path} and {q}.',
    inputSchema: { type: 'object', properties: { path: { type: 'string' }, q: { type: 'string' } } },
    run: (a) => qpuChromeOf(str(a.path, '/'), str(a.q)),
  },
{
    name: 'qpu_widgets',
    description: 'Licensed-site chrome widgets. UUID streams only. Payload off. Share across named HTTPS hosts.',
    inputSchema: { type: 'object', properties: { at: { type: 'number' } } },
    run: (a) => {
      const at = num(a.at)
      return qpuWidgetsOf(at === undefined ? 0 : at)
    },
  },
{
    name: 'qpu_seo',
    description: 'Canonical, OG, JSON-LD, head for {path}. GET /search stays chrome JSON.',
    inputSchema: { type: 'object', properties: { path: { type: 'string' } } },
    run: (a) => qpuSeoOf(str(a.path, '/')),
  },
{
    name: 'qpu_sitemap',
    description: 'Sitemap from constructors. {xml:true} returns XML.',
    inputSchema: { type: 'object', properties: { xml: { type: 'boolean' } } },
    run: (a) => (a.xml ? qpuSitemapXmlOf() : { urls: qpuSitemapOf(), pages: qpuRoutesOf().length }),
  },
{
    name: 'qpu_robots',
    description: 'robots.txt pointing at the constructor sitemap.',
    inputSchema: { type: 'object', properties: {} },
    run: () => ({ text: qpuRobotsTxtOf() }),
  },
{
    name: 'qpu_audit',
    description: 'SEO audit of every route. Returns {ok,pages,gaps}.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuSeoAuditOf(),
  },
{
    name: 'qpu_events',
    description: 'Fourteen UI event kinds occupying VE faces.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealEventsOf(),
  },
{
    name: 'qpu_listen',
    description: 'Same reading as qpu_events.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealEventsOf(),
  },
{
    name: 'qpu_event',
    description: 'Map one DOM event {type} onto a VE face. Unknown types refuse.',
    inputSchema: { type: 'object', properties: { type: { type: 'string' } }, required: ['type'] },
    run: (a) => qpuEventOf(str(a.type)),
  },
{
    name: 'qpu_boot',
    description: 'Boot matrix: eight Alpine ISAs times trinity parts. Chip empty.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealBootOf(),
  },
{
    name: 'qpu_netboot',
    description: 'Same reading as qpu_boot.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealBootOf(),
  },
{
    name: 'qpu_boot_harvest',
    description: 'Harvest census. Not allowed unless a fused QPU fetch is passed. live:true is refused — no network outside QPU.',
    inputSchema: { type: 'object', properties: { live: { type: 'boolean' } } },
    run: async (a) => {
      if (a.live === true) {
        return {
          requested: QPU_BOOT_ARCHES.length,
          ported: 0,
          pins: [],
          holds: false,
          live: false,
          fused: false,
        }
      }
      return qpuBootHarvestOf()
    },
  },
{
    name: 'qpu_experience',
    description: 'Inner and outer rotors of the chip. Returns involution, tetrahedra, vortex, glow.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealExperienceOf(),
  },
{
    name: 'qpu_involution',
    description: 'Same reading as qpu_experience.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealExperienceOf(),
  },
{
    name: 'qpu_live',
    description: 'Occupancy now. Optional {at} milliseconds. k walks VE faces.',
    inputSchema: { type: 'object', properties: { at: { type: 'number' } } },
    run: (a) => {
      const at = num(a.at)
      return qpuUnrealLiveOf(at === undefined ? Date.now() : at)
    },
  },
{
    name: 'qpu_now',
    description: 'Same reading as qpu_live.',
    inputSchema: { type: 'object', properties: { at: { type: 'number' } } },
    run: (a) => {
      const at = num(a.at)
      return qpuUnrealLiveOf(at === undefined ? Date.now() : at)
    },
  },
{
    name: 'qpu_og',
    description: 'Hero Open Graph card. Returns {href,width,height,type,alt}. Image is GET /og.svg.',
    inputSchema: { type: 'object', properties: {} },
    run: async () => {
      const { qpuOgOf } = await import('./og.js')
      const { svg: _svg, ...og } = qpuOgOf()
      return og
    },
  },
{
    name: 'qpu_standing',
    description: 'uuidna Lean keys this worker cites, split by axiom file. Optional {file} or {role: is|can|may}.',
    inputSchema: {
      type: 'object',
      properties: {
        file: { type: 'string' },
        role: { type: 'string', enum: ['is', 'can', 'may'] },
      },
    },
    run: (a) => {
      const roleRaw = str(a.role)
      const role = roleRaw === 'is' || roleRaw === 'can' || roleRaw === 'may' ? roleRaw : undefined
      const file = str(a.file) || undefined
      if (file || role) return qpuStandingOf({ file, role })
      return qpuUnrealStandingOf()
    },
  },
{
    name: 'qpu_census',
    description: 'Same reading as qpu_standing.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealStandingOf(),
  },
{
    name: 'qpu_translator',
    description: 'Unreal translator. Fourteen localization cultures and fourteen programming languages. String empty. Occupancy of the translator, not a live compile.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealTranslatorOf(),
  },
{
    name: 'qpu_locale',
    description: 'Same reading as qpu_translator.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealTranslatorOf(),
  },
{
    name: 'qpu_engine',
    description: 'Unreal Engine occupancy. Fourteen Building Virtual Worlds faces, Programming with C++, Reflection System census. Compile empty. Named Epic HTTPS. When never.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealEngineOf(),
  },
{
    name: 'qpu_docs',
    description: 'Same reading as qpu_engine.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealEngineOf(),
  },
{
    name: 'qpu_worlds',
    description: 'Build any world from fourteen Unreal Engine faces on serverless ops. Optional {face}. Compile empty. Hardware any. When never.',
    inputSchema: { type: 'object', properties: { face: { type: 'integer' } } },
    run: (a) => {
      const face = num(a.face)
      return face === undefined ? qpuUnrealWorldsOf() : qpuUnrealWorldsOf(face)
    },
  },
{
    name: 'qpu_build',
    description: 'Same reading as qpu_worlds.',
    inputSchema: { type: 'object', properties: { face: { type: 'integer' } } },
    run: (a) => {
      const face = num(a.face)
      return face === undefined ? qpuUnrealWorldsOf() : qpuUnrealWorldsOf(face)
    },
  },
{
    name: 'qpu_scan',
    description: 'RealityScan occupancy. Seven named Epic HTTPS features. paRSer pattern involutes Remote Command REST/gRPC. Compile empty. Optional {ray}. When never.',
    inputSchema: { type: 'object', properties: { ray: { type: 'integer' } } },
    run: (a) => {
      const ray = num(a.ray)
      return ray === undefined ? qpuUnrealScanOf() : qpuUnrealScanOf(ray)
    },
  },
{
    name: 'qpu_parser',
    description: 'Same reading as qpu_scan.',
    inputSchema: { type: 'object', properties: { ray: { type: 'integer' } } },
    run: (a) => {
      const ray = num(a.ray)
      return ray === undefined ? qpuUnrealScanOf() : qpuUnrealScanOf(ray)
    },
  },
{
    name: 'qpu_trading',
    description: 'Occupancy of fused trading books. Fourteen strategies. Uuidna sun, moon, calendar. Optional {face} applies one hue. Quotes empty. When never.',
    inputSchema: { type: 'object', properties: { face: { type: 'integer' } } },
    run: (a) => {
      const face = num(a.face)
      return face === undefined ? qpuUnrealTradingOf() : qpuUnrealTradingOf(face)
    },
  },
{
    name: 'qpu_leap',
    description: 'Same reading as qpu_trading.',
    inputSchema: { type: 'object', properties: { face: { type: 'integer' } } },
    run: (a) => {
      const face = num(a.face)
      return face === undefined ? qpuUnrealTradingOf() : qpuUnrealTradingOf(face)
    },
  },
{
    name: 'qpu_hardware',
    description: 'Occupancy of every named ISA and hardware point. qpu, os, games, and apps run on all of them. Licensed 2^n even on i386. HTML publishes at hardware.uuidna.com. Kind qpu never binds. When never.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealHardwareOf(),
  },
{
    name: 'qpu_capacity',
    description: 'Same reading as qpu_hardware.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealHardwareOf(),
  },
{
    name: 'qpu_theorems',
    description: 'Theorems explained by axioms and visualised in quantum. Clear proof and format. Complex lines lead to Lean discoveries. Mint empty. HTML publishes at lean.uuidna.com.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealTheoremsOf(),
  },
{
    name: 'qpu_cited',
    description: 'Same reading as qpu_theorems.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealTheoremsOf(),
  },
{
    name: 'qpu_cern',
    description: 'Unreal occupies Lean CERN. Fourteen named CERN HTTPS APIs. Leads are the Lean register fused onto INSPIRE. Mint empty. HTML publishes at cern.uuidna.com.',
    inputSchema: { type: 'object', properties: { face: { type: 'integer' } } },
    run: (a) => {
      const raw = a.face
      const face = raw == null || raw === '' ? undefined : Number(raw)
      return face === undefined ? qpuUnrealCernOf() : qpuUnrealCernOf(face)
    },
  },
{
    name: 'qpu_lhc',
    description: 'Same reading as qpu_cern.',
    inputSchema: { type: 'object', properties: { face: { type: 'integer' } } },
    run: (a) => {
      const raw = a.face
      const face = raw == null || raw === '' ? undefined : Number(raw)
      return face === undefined ? qpuUnrealCernOf() : qpuUnrealCernOf(face)
    },
  },
{
    name: 'qpu_axioms',
    description: 'Axioms explained by theorems and visualised in quantum. Clear proof and format. Complex lines lead to Lean discoveries. Axiom empty. HTML publishes at lean.uuidna.com.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealAxiomsOf(),
  },
{
    name: 'qpu_wings',
    description: 'Same reading as qpu_axioms.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealAxiomsOf(),
  },
{
    name: 'qpu_solutions',
    description: 'Uuidna involutes error correction from the harmonic perspective. Solutions explain drift with Lean theorem/axiom ratios. Hardware any. When never.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealSolutionsOf(),
  },
{
    name: 'qpu_drift',
    description: 'Same reading as qpu_solutions.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealSolutionsOf(),
  },
{
    name: 'qpu_models',
    description: 'Uuidna intelligence, reasoning, and autonomy at scale versus live AI, quantum, and hardware APIs. Comparisons use only live API data. Hardware any. When never.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealModelsOf(),
  },
{
    name: 'qpu_intelligence',
    description: 'Same reading as qpu_models.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealModelsOf(),
  },
{
    name: 'qpu_codec',
    description: 'Lossless hexbit compress and decompress on every occupancy door and axiom wing. Interact true. Fetches never. Hardware any. When never.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealCodecOf(),
  },
{
    name: 'qpu_pack',
    description: 'Same reading as qpu_codec.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealCodecOf(),
  },
{
    name: 'qpu_intruders',
    description: 'Hexbit page detector. Sixteen folded bytes. Named traitors are forgeries in the artifact, never a person. Hardware any. When never.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealIntrudersOf(),
  },
{
    name: 'qpu_guard',
    description: 'Same reading as qpu_intruders.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealIntrudersOf(),
  },
{
    name: 'qpu_discovery',
    description: 'Worker discovery document. Optional {origin}.',
    inputSchema: { type: 'object', properties: { origin: { type: 'string' } } },
    run: (a) => qpuDiscoveryOf(str(a.origin, `https://${QPU_HOST}`)),
  },
{
    name: 'qpu_donate',
    description: 'Captain-coins URL. Requires {referrer}.',
    inputSchema: { type: 'object', properties: { referrer: { type: 'string' } }, required: ['referrer'] },
    run: (a) => ({ url: donateUrl(str(a.referrer)) }),
  },
{
    name: 'qpu_machine',
    description: 'Seat, width, hologram, fused environment. Chip stays empty; env auto-recognizes.',
    inputSchema: { type: 'object', properties: {} },
    run: (_a, env) => ({ ...qpuMachineOf(), environment: qpuRecognizeOf(env) }),
  },
{
    name: 'qpu_fetch',
    description: 'Execute a worker reading for {path} in-process. Returns {status,body}.',
    inputSchema: { type: 'object', properties: { path: { type: 'string' } } },
    run: async (a, env) => {
      const { handleQpuFetch } = await import('./edge.js')
      const path = str(a.path, '/')
      const res = await handleQpuFetch(new Request(`https://${QPU_HOST}${path.startsWith('/') ? path : `/${path}`}`), env)
      const text = await res.text()
      let body: unknown = text
      try { body = JSON.parse(text) } catch { /* keep text */ }
      return { status: res.status, type: res.headers.get('content-type'), body }
    },
  },
{
    name: 'qpu_providers',
    // TODO: occupancy re-exports @uuidna/qpu; local src/bindings folders are gone
    description: 'src/bindings folders: cloudflare google aws azure ibm oracle hardware arch.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuProvidersOf().map((p) => ({ name: p.name, seat: p.seat, bindings: p.bindings.length })),
  },
{
    name: 'qpu_environment',
    description: 'Always fused auto-recognized environment. Chip named QPU never binds.',
    inputSchema: { type: 'object', properties: {} },
    run: (_a, env) => qpuRecognizeOf(env),
  },
{
    name: 'qpu_bindings',
    description: 'Binding census. Optional {provider}. Returns driver readings.',
    inputSchema: { type: 'object', properties: { provider: { type: 'string' } } },
    run: (a, env) => qpuBindingsOf(env, str(a.provider) || undefined),
  },
{
    name: 'qpu_drive',
    description: 'Drive a binding: {provider,kind,op,key,value}.',
    inputSchema: {
      type: 'object',
      properties: {
        provider: { type: 'string' },
        kind: { type: 'string' },
        op: { type: 'string' },
        key: { type: 'string' },
        value: {},
      },
      required: ['kind'],
    },
    run: (a, env) => qpuDrive(env, str(a.provider, 'cloudflare'), str(a.kind), str(a.op, 'probe'), a),
  },
{
    name: 'qpu_fractal',
    description: 'Fused fractal: pentagram, hologram, fourteen faces, providers, all serverless. Chip empty.',
    inputSchema: { type: 'object', properties: {} },
    run: async (_a, env) => {
      const { qpuFractalOf } = await import('./fractal.js')
      return qpuFractalOf(env)
    },
  },
{
    name: 'qpu_scale',
    description: 'Serverless scale census: native transports, bound lanes, peers.',
    inputSchema: { type: 'object', properties: {} },
    run: async (_a, env) => {
      const { qpuScaleOf } = await import('./scale.js')
      return qpuScaleOf(env)
    },
  },
{
    name: 'qpu_peers',
    description: 'Sandbox HTTP origins. Licence host plus QPU_FUSE_DOMAINS. Unknown hosts in QPU_PEERS refuse.',
    inputSchema: { type: 'object', properties: {} },
    run: async (_a, env) => {
      const { qpuPeersOf } = await import('./scale.js')
      return { peers: qpuPeersOf(env) }
    },
  },
{
    name: 'qpu_fanout',
    description: 'Call {tool} on every peer over MCP and bound RUN lanes. Refuses nested fanout.',
    inputSchema: {
      type: 'object',
      properties: { tool: { type: 'string' }, arguments: { type: 'object' } },
      required: ['tool'],
    },
    run: async (a, env) => {
      const { qpuFanoutOf } = await import('./scale.js')
      return qpuFanoutOf(env, str(a.tool, 'qpu_seat'), (a.arguments as Record<string, unknown>) ?? {})
    },
  }
]

export const QPU_TOOLS: readonly McpTool[] = tools

export const qpuMcpToolNames = (): string[] => QPU_TOOLS.map((t) => t.name)

export const qpuMcpCall = (
  name: string,
  args: Record<string, unknown> = {},
  env?: QpuEnv,
): unknown | Promise<unknown> => {
  const t = QPU_TOOLS.find((x) => x.name === name)
  if (!t) throw new Error(`unknown tool: ${name}`)
  return t.run(args, env)
}
