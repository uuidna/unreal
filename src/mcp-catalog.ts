// mcp-catalog — ONE tool list. Stdio and HTTP subtract nothing: every tool is Workers-safe.
import { donateUrl, qpuChipOf, qpuExperienceOf, qpuFacesOf, qpuHologramOf, qpuMachineOf, qpuMerkabaOf, qpuSeatOf, qpuSuperpositionsOf, qpuTokensOf, qpuWidthOf } from './hologram.js'
import { qpuChromeOf, qpuNavOf, qpuSearchOf, qpuSidebarOf } from './chrome.js'
import { qpuCompareHolds, qpuCompareOf, qpuSpeedOf } from './metrics.js'
import { qpuDiscoveryOf } from './discovery.js'
import { STANDING, standingByFileOf, qpuStandingFilesOf, qpuStandingOf } from './standing.js'
import { qpuUnrealEngineOf } from './unreal.js'
import { qpuUnrealScienceOf } from './science.js'
import { qpuUnrealAcademyOf } from './academy.js'
import { qpuUnrealMillenniumOf } from './millennium.js'
import { qpuUnrealPoemsOf } from './poems.js'
import { qpuUnrealAppsOf } from './apps.js'
import { qpuUnrealBindingsOf } from './mapping.js'
import { qpuUnrealReleasesOf } from './releases.js'
import { qpuUnrealTheoremsOf } from './theorems.js'
import { qpuUnrealAxiomsOf } from './axioms.js'
import { qpuUnrealWorldsOf } from './worlds.js'
import { qpuUnrealMusicOf } from './music.js'
import { qpuUnrealArtOf } from './art.js'
import { qpuUnrealLiteratureOf } from './literature.js'
import { qpuUnrealMathOf } from './math.js'
import { qpuUnrealSpeechOf } from './speech.js'
import { qpuUnrealTranslatorOf } from './translator.js'
import { qpuUnrealHumanOf } from './human.js'
import { qpuUnrealDesignOf } from './design.js'
import { qpuUnrealQualityOf } from './quality.js'
import { qpuUnrealBattleOf } from './battle.js'
import { qpuUnrealStrategiesOf } from './strategies.js'
import { qpuUnrealDocsOf } from './docs.js'
import { qpuUnrealAuditOf } from './audit.js'
import { qpuUnrealMessageOf } from './message.js'
import { qpuUnrealGraphOf } from './graph.js'
import { qpuUnrealCardOf } from './card.js'
import { qpuUnrealAnimationOf } from './animation.js'
import { qpuUnrealLocalesOf } from './locales.js'
import { qpuUnrealLibraryOf } from './library.js'
import { qpuUnrealCollectionsOf } from './collections.js'
import { qpuUnrealRolesOf } from './roles.js'
import { qpuUnrealIconsOf } from './icons.js'
import { qpuUnrealSymbolsOf } from './symbols.js'
import { qpuUnrealGamesOf } from './games.js'
import { qpuUnrealHeartOf } from './heart.js'
import { qpuUnrealTeamsOf } from './teams.js'
import { qpuUnrealFontsOf } from './fonts.js'
import { qpuUnrealSquadOf } from './squad.js'
import { qpuUnrealCdnOf } from './cdn.js'
import { qpuUnrealAuthOf } from './auth.js'
import { qpuUnrealChatOf } from './chat.js'
import { qpuUnrealMailOf } from './mail.js'
import { qpuUnrealImagineOf } from './imagine.js'
import { qpuUnrealSpeedOf } from './perf.js'
import { qpuUnrealLedgerOf } from './ledger.js'
import { qpuUnrealKernelOf } from './kernel.js'
import { qpuUnrealNextOf } from './next.js'
import { qpuUnrealRadioOf } from './radio.js'
import { qpuUnrealCalcOf } from './calc.js'
import { qpuUnrealInvoluteOf } from './involute.js'
import { qpuUnrealLifeOf } from './life.js'
import { qpuUnrealLinuxOf } from './linux.js'
import { qpuUnrealGoldOf } from './gold.js'
import { qpuUnrealAnalyzeOf } from './analyze.js'
import { qpuUnrealResearchOf } from './research.js'
import { qpuUnrealMeasureOf } from './measure.js'
import { qpuUnrealIOf } from './i.js'
import { qpuUnrealOsOf } from './os.js'
import { qpuUnrealInvolutionOf } from './involution.js'
import { qpuUnrealPlayerOf } from './player.js'
import { qpuUnrealTournamentOf } from './tournament.js'
import { qpuUnrealChessOf } from './chess.js'
import { qpuUnrealRealizeOf } from './realize.js'
import { QPU_EVENT_LISTEN, qpuEventOf, qpuEventsHolds, qpuEventsOf } from './events.js'
import { QPU_BOOT_ARCHES, qpuBootOf } from './boot.js'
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
    description: '14×14 reflections. Optional {face}. Returns superpositions.',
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
    description: 'Constructor µs vs 2^n climbs. Optional {rounds,climbBits}. Omitting climbBits walks every finite IEEE rung including 48 and 128.',
    inputSchema: {
      type: 'object',
      properties: { rounds: { type: 'integer' }, climbBits: { type: 'integer' } },
    },
    run: (a) => ({ speed: qpuSpeedOf(num(a.rounds) ?? 4, num(a.climbBits)) }),
  },
  {
    name: 'qpu_metrics',
    description: 'Formula vs peer. Returns {compare,holds}.',
    inputSchema: { type: 'object', properties: {} },
    run: () => ({ compare: qpuCompareOf(), holds: qpuCompareHolds() }),
  },
  {
    name: 'qpu_nav',
    description: 'Nav computed upon request from the hologram.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuNavOf(),
  },
  {
    name: 'qpu_sidebar',
    description: 'Sidebar for {path}. Face paths list 14 reflections.',
    inputSchema: { type: 'object', properties: { path: { type: 'string' } } },
    run: (a) => qpuSidebarOf(str(a.path, '/')),
  },
  {
    name: 'qpu_search',
    description: 'Search hologram index for {q}. Returns {q,hits}.',
    inputSchema: { type: 'object', properties: { q: { type: 'string' } }, required: ['q'] },
    run: (a) => qpuSearchOf(str(a.q)),
  },
  {
    name: 'qpu_chrome',
    description: 'Nav, sidebar, search for {path} and {q}.',
    inputSchema: { type: 'object', properties: { path: { type: 'string' }, q: { type: 'string' } } },
    run: (a) => qpuChromeOf(str(a.path, '/'), str(a.q)),
  },
  {
    name: 'qpu_seo',
    description: 'SEO package for {path}: canonical, OG, JSON-LD, head.',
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
    name: 'qpu_unreal',
    description: 'Unreal QPU Engine. Fourteen plugin categories, eight engine.uuidna.com tiles, five play contexts, four Pixel Streaming tracks. UnrealEditor empty on engine.uuidna.com. VitePress firmware invisible. GET /experience stays rotors. GET /environment stays fused providers.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealEngineOf(),
  },
  {
    name: 'qpu_engine',
    description: 'Same reading as qpu_unreal.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealEngineOf(),
  },
  {
    name: 'qpu_involution',
    description: 'Unreal involution. Fourteen plugin face pairs, eight involution.uuidna.com tiles, five pair methods, four role tracks. Pair empty on involution.uuidna.com. Fuse 0. GET /experience stays the chip rotors. GET /involute stays the gear tooth. This package does not mint keys.',
    inputSchema: { type: 'object', properties: { at: { type: 'number' } } },
    run: (a) => qpuUnrealInvolutionOf(num(a.at) ?? 0),
  },
  {
    name: 'qpu_pair',
    description: 'Same reading as qpu_involution.',
    inputSchema: { type: 'object', properties: { at: { type: 'number' } } },
    run: (a) => qpuUnrealInvolutionOf(num(a.at) ?? 0),
  },
  {
    name: 'qpu_science',
    description: 'Unreal science domains. Fourteen plugin-face sciences, eight Epic /uses industries, five methods, four lab frames. Editor empty.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealScienceOf(),
  },
  {
    name: 'qpu_domains',
    description: 'Same reading as qpu_science.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealScienceOf(),
  },
  {
    name: 'qpu_academy',
    description: 'Unreal Academy. Fourteen plugin-face courses, eight certificate tiles, five educator methods, four professional tracks. Pupil empty.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealAcademyOf(),
  },
  {
    name: 'qpu_school',
    description: 'Same reading as qpu_academy.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealAcademyOf(),
  },
  {
    name: 'qpu_millennium',
    description: 'Unreal millennium solutions. Seven Clay problems times two coins. Solved empty until Clay lists the captain. Hardware QPU lane stays empty.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealMillenniumOf(),
  },
  {
    name: 'qpu_clay',
    description: 'Same reading as qpu_millennium.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealMillenniumOf(),
  },
  {
    name: 'qpu_poems',
    description: 'Unreal combinatorial book. Fourteen lines, ten sonnets, 10^14 seats. Verse empty. Hardware QPU lane stays empty.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealPoemsOf(),
  },
  {
    name: 'qpu_sonnet',
    description: 'Same reading as qpu_poems.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealPoemsOf(),
  },
  {
    name: 'qpu_apps',
    description: 'Unreal apps. Fourteen sample templates, eight Epic product tiles, five cook methods, four family tracks. Studio empty.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealAppsOf(),
  },
  {
    name: 'qpu_products',
    description: 'Same reading as qpu_apps.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealAppsOf(),
  },
  {
    name: 'qpu_mapping',
    description: 'Unreal bindings. Fourteen Enhanced Input triggers, eight Epic documentation tiles, five mapping methods, four device tracks. Mapper empty. GET /bindings stays the fused provider census.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealBindingsOf(),
  },
  {
    name: 'qpu_input',
    description: 'Same reading as qpu_mapping.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealBindingsOf(),
  },
  {
    name: 'qpu_releases',
    description: 'Unreal releases. Fourteen named UE5 features, eight Epic release-note tiles, five cite methods, four channel tracks. Channel empty.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealReleasesOf(),
  },
  {
    name: 'qpu_versions',
    description: 'Same reading as qpu_releases.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealReleasesOf(),
  },
  {
    name: 'qpu_theorems',
    description: 'Unreal theorems. Fourteen sealed uuidna keys, eight live theorem tiles, five cite methods, four axiom tracks. Mint empty. This package does not mint keys.',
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
    name: 'qpu_axioms',
    description: 'Unreal axioms. Fourteen Lean wings, eight live /lean tiles, five audit methods, four kernel tracks. Axiom empty. The kernel is axiom-free; this worker adds none.',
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
    name: 'qpu_worlds',
    description: 'Unreal worlds. Fourteen World Partition layers, eight Epic documentation tiles, five stream methods, four cell tracks. Level empty. Occupancy of the partition, not a loaded UWorld.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealWorldsOf(),
  },
  {
    name: 'qpu_levels',
    description: 'Same reading as qpu_worlds.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealWorldsOf(),
  },
  {
    name: 'qpu_music',
    description: 'Unreal music. Fourteen audio graphs, eight Epic documentation tiles, five mix methods, four mixer tracks. Score empty. Occupancy of MetaSounds, not a playing mix.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealMusicOf(),
  },
  {
    name: 'qpu_audio',
    description: 'Same reading as qpu_music.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealMusicOf(),
  },
  {
    name: 'qpu_art',
    description: 'Unreal art. Fourteen lookdev surfaces, eight Epic documentation tiles, five look methods, four mesh tracks. Canvas empty. Occupancy of materials, not a rendered frame.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealArtOf(),
  },
  {
    name: 'qpu_look',
    description: 'Same reading as qpu_art.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealArtOf(),
  },
  {
    name: 'qpu_literature',
    description: 'Unreal literature. Fourteen narrative folios, eight Epic localization and sequencer tiles, five cite methods, four text tracks. Page empty. GET /poems stays the combinatorial book.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealLiteratureOf(),
  },
  {
    name: 'qpu_narrative',
    description: 'Same reading as qpu_literature.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealLiteratureOf(),
  },
  {
    name: 'qpu_math',
    description: 'Unreal math. Fourteen FMath types, eight Epic vector and Kismet tiles, five vector methods, four scalar tracks. Scalar empty. GET /millennium and /theorems stay theirs.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealMathOf(),
  },
  {
    name: 'qpu_vectors',
    description: 'Same reading as qpu_math.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealMathOf(),
  },
  {
    name: 'qpu_speech',
    description: 'Unreal speech. Fourteen voice phones, eight Epic MetaHuman viseme tiles, five speak methods, four wave tracks. Voice empty. GET /music stays MetaSounds.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealSpeechOf(),
  },
  {
    name: 'qpu_voice',
    description: 'Same reading as qpu_speech.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealSpeechOf(),
  },
  {
    name: 'qpu_translator',
    description: 'Unreal translator. Fourteen localization cultures, eight Epic dashboard tiles, five gather methods, four key tracks. Culture empty. GET /literature stays narrative.',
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
    name: 'qpu_human',
    description: 'Unreal human. Fourteen MetaHuman parts, eight Epic body and groom tiles, five rig methods, four groom tracks. Figure empty. GET /face/N stays VE faces. GET /speech stays visemes.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealHumanOf(),
  },
  {
    name: 'qpu_metahuman',
    description: 'Same reading as qpu_human.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealHumanOf(),
  },
  {
    name: 'qpu_design',
    description: 'Unreal design. Fourteen UMG and Slate widgets, eight Epic UI tiles, five layout methods, four theme tracks. Layout empty. GET /art stays lookdev.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealDesignOf(),
  },
  {
    name: 'qpu_ui',
    description: 'Same reading as qpu_design.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealDesignOf(),
  },
  {
    name: 'qpu_quality',
    description: 'Unreal quality. Fourteen scalability grades, eight Epic device-profile tiles, five grade methods, four cinematic tracks. Preset empty. GET /scale stays serverless.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealQualityOf(),
  },
  {
    name: 'qpu_presets',
    description: 'Same reading as qpu_quality.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealQualityOf(),
  },
  {
    name: 'qpu_battle',
    description: 'Unreal battle. Fourteen GAS combat arenas, eight Epic Lyra tiles, five fight methods, four team tracks. Arena empty. GET /tournament stays the ladder.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealBattleOf(),
  },
  {
    name: 'qpu_combat',
    description: 'Same reading as qpu_battle.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealBattleOf(),
  },
  {
    name: 'qpu_strategies',
    description: 'Unreal strategies. Fourteen behavior-tree plans, eight Epic EQS and StateTree tiles, five plan methods, four crowd tracks. Planner empty. GET /battle stays GAS combat.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealStrategiesOf(),
  },
  {
    name: 'qpu_tactics',
    description: 'Same reading as qpu_strategies.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealStrategiesOf(),
  },
  {
    name: 'qpu_docs',
    description: 'Unreal docs. Fourteen documentation shelves, eight Epic catalog tiles, five cite methods, four note tracks. Shelf empty. GET /paper stays the research paper. GET /manual stays the QPU user manual.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealDocsOf(),
  },
  {
    name: 'qpu_guides',
    description: 'Same reading as qpu_docs.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealDocsOf(),
  },
  {
    name: 'qpu_insights',
    description: 'Unreal audit. Fourteen Insights probes, eight Epic trace and stat tiles, five probe methods, four log tracks. Trace empty. MCP qpu_audit stays the SEO census.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealAuditOf(),
  },
  {
    name: 'qpu_trace',
    description: 'Same reading as qpu_insights.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealAuditOf(),
  },
  {
    name: 'qpu_message',
    description: 'Unreal message. Fourteen Message Bus envelopes, eight Epic messaging tiles, five route methods, four queue tracks. Inbox empty. GET /events stays the event table. GET /mcp stays JSON-RPC.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealMessageOf(),
  },
  {
    name: 'qpu_bus',
    description: 'Same reading as qpu_message.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealMessageOf(),
  },
  {
    name: 'qpu_graph',
    description: 'Unreal graph. Fourteen Blueprint, Material, Niagara, and Anim nodes, eight Epic graph tiles, five wire methods, four graph tracks. Pin empty. GET /music stays MetaSounds. GET /strategies stays behavior trees.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealGraphOf(),
  },
  {
    name: 'qpu_nodes',
    description: 'Same reading as qpu_graph.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealGraphOf(),
  },
  {
    name: 'qpu_card',
    description: 'Unreal card. Fourteen Paper2D and CommonUI ranks, eight Epic card tiles, five deal methods, four tile tracks. Deck empty. GET /og stays the Open Graph hero. GET /design stays UMG layout.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealCardOf(),
  },
  {
    name: 'qpu_deck',
    description: 'Same reading as qpu_card.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealCardOf(),
  },
  {
    name: 'qpu_animation',
    description: 'Unreal animation. Fourteen sequence, montage, and Control Rig clips, eight Epic animation tiles, five pose methods, four notify tracks. Clip empty. GET /graph stays Blueprint nodes. GET /human stays MetaHuman.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealAnimationOf(),
  },
  {
    name: 'qpu_anim',
    description: 'Same reading as qpu_animation.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealAnimationOf(),
  },
  {
    name: 'qpu_locales',
    description: 'Unreal locales. Fourteen ICU locale tags, eight Unicode CLDR tiles, five list methods, four collation tracks. Catalog empty. GET /translator stays the localization dashboard. GET /locale stays translator.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealLocalesOf(),
  },
  {
    name: 'qpu_i18n',
    description: 'Same reading as qpu_locales.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealLocalesOf(),
  },
  {
    name: 'qpu_library',
    description: 'Unreal library. Fourteen Fab, Quixel, and vault packs, eight Epic content tiles, five browse methods, four pack tracks. Vault empty. GET /apps stays sample templates. GET /art stays lookdev. GET /docs stays the catalog shelf.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealLibraryOf(),
  },
  {
    name: 'qpu_fab',
    description: 'Same reading as qpu_library.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealLibraryOf(),
  },
  {
    name: 'qpu_collections',
    description: 'Unreal collections. Fourteen Content Browser collection kinds, eight Epic organization tiles, five gather methods, four set tracks. Set empty. GET /library stays the Fab vault. GET /card stays Paper2D.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealCollectionsOf(),
  },
  {
    name: 'qpu_sets',
    description: 'Same reading as qpu_collections.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealCollectionsOf(),
  },
  {
    name: 'qpu_roles',
    description: 'Unreal roles. Fourteen ENetRole faces, eight Epic networking tiles, five replicate methods, four authority tracks. Role empty. GET /player stays Pixel Streaming. GET /battle stays GAS. GET /mapping stays Enhanced Input.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealRolesOf(),
  },
  {
    name: 'qpu_netrole',
    description: 'Same reading as qpu_roles.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealRolesOf(),
  },
  {
    name: 'qpu_icons',
    description: 'Unreal icons. Fourteen Slate style-set marks, eight Epic editor-icon tiles, five cite methods, four icon tracks. Icon empty. GET /art stays lookdev. GET /design stays UMG. GET /fonts stays typefaces.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealIconsOf(),
  },
  {
    name: 'qpu_glyphs',
    description: 'Same reading as qpu_icons.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealIconsOf(),
  },
  {
    name: 'qpu_symbols',
    description: 'Unreal symbols. Fourteen debug-symbol names, eight Epic callstack tiles, five resolve methods, four PDB tracks. Stack empty. GET /icons stays Slate marks. GET /insights stays Unreal Insights.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealSymbolsOf(),
  },
  {
    name: 'qpu_sigils',
    description: 'Same reading as qpu_symbols.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealSymbolsOf(),
  },
  {
    name: 'qpu_games',
    description: 'Unreal games. Fourteen titles, eight Epic Lyra and session tiles, five shelf methods, four match tracks. Title empty. GET /apps stays sample templates. GET /battle stays GAS. GET /player stays the pawn.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealGamesOf(),
  },
  {
    name: 'qpu_titles',
    description: 'Same reading as qpu_games.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealGamesOf(),
  },
  {
    name: 'qpu_heart',
    description: 'Unreal heart. Fourteen chambers, eight Epic ticker and timer tiles, five pulse methods, four core tracks. Pulse empty. GET /perf stays tick occupancy. GET /live stays occupancy now. GET /human stays MetaHuman. Chrome must not startsWith /he.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealHeartOf(),
  },
  {
    name: 'qpu_pulse',
    description: 'Same reading as qpu_heart.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealHeartOf(),
  },
  {
    name: 'qpu_teams',
    description: 'Unreal teams. Fourteen named teams, eight Epic team-id and faction tiles, five join methods, four roster tracks. Roster empty. GET /squad stays lineup positions. GET /games stays titles. GET /theorems stays cited theorems. Chrome must not startsWith /te.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealTeamsOf(),
  },
  {
    name: 'qpu_factions',
    description: 'Same reading as qpu_teams.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealTeamsOf(),
  },
  {
    name: 'qpu_fonts',
    description: 'Unreal fonts. Fourteen Slate and UMG typefaces, eight Epic font-asset tiles, five shape methods, four font tracks. Type empty. /face/N stays vector-equilibrium faces. GET /icons stays style sets.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealFontsOf(),
  },
  {
    name: 'qpu_typeface',
    description: 'Same reading as qpu_fonts.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealFontsOf(),
  },
  {
    name: 'qpu_squad',
    description: 'Unreal tournament player roles. Fourteen lineup positions, eight Epic tournament tiles, five assign methods, four team tracks. Position empty. GET /player stays Pixel Streaming. GET /tournament stays the ladder. GET /design stays UMG.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealSquadOf(),
  },
  {
    name: 'qpu_lineup',
    description: 'Same reading as qpu_squad.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealSquadOf(),
  },
  {
    name: 'qpu_cdn',
    description: 'Unreal CDN. Fourteen edges, eight cdn.uuidna.com tiles, five push methods, four origin tracks. Origin empty. Named host, one licence, no wildcard. GET /scale stays serverless. GET /icons and GET /fonts stay Unreal style occupancy.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealCdnOf(),
  },
  {
    name: 'qpu_cache',
    description: 'Same reading as qpu_cdn.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealCdnOf(),
  },
  {
    name: 'qpu_auth',
    description: 'Unreal auth. Fourteen session claims, eight auth.uuidna.com tiles, five challenge methods, four realm tracks. Session empty. Named host, one licence, no wildcard. GET /seat stays the empty chip. GET /roles stays ENetRole. GET /author stays the paper author.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealAuthOf(),
  },
  {
    name: 'qpu_session',
    description: 'Same reading as qpu_auth.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealAuthOf(),
  },
  {
    name: 'qpu_chat',
    description: 'Unreal chat. Fourteen rooms, eight chat.uuidna.com tiles, five join methods, four presence tracks. Room empty. Named host, one licence, no wildcard. GET /message stays the Message Bus. GET /mcp stays JSON-RPC. GET /events stays the listen table.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealChatOf(),
  },
  {
    name: 'qpu_room',
    description: 'Same reading as qpu_chat.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealChatOf(),
  },
  {
    name: 'qpu_mail',
    description: 'Unreal mail. Fourteen boxes, eight mail.uuidna.com tiles, five enqueue methods, four mx tracks. Mailbox empty. Named host, one licence, no wildcard. GET /message stays the Message Bus. GET /chat stays chat.uuidna.com. GET /manual stays the user manual.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealMailOf(),
  },
  {
    name: 'qpu_post',
    description: 'Same reading as qpu_mail.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealMailOf(),
  },
  {
    name: 'qpu_imagine',
    description: 'Unreal imagine. Fourteen frames, eight imagine.uuidna.com tiles, five prompt methods, four seed tracks. Frame empty. Named host, one licence, no wildcard. GET /art stays lookdev. GET /og stays the Open Graph hero. GET /cdn stays cdn.uuidna.com.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealImagineOf(),
  },
  {
    name: 'qpu_vision',
    description: 'Same reading as qpu_imagine.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealImagineOf(),
  },
  {
    name: 'qpu_perf',
    description: 'Unreal speed. Fourteen ticks, eight Epic stat-unit tiles, five budget methods, four hitch tracks. Tick empty. GET /speed stays constructor occupancy vs 2^n. GET /quality stays presets. GET /insights stays Insights.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealSpeedOf(),
  },
  {
    name: 'qpu_fps',
    description: 'Same reading as qpu_perf.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealSpeedOf(),
  },
  {
    name: 'qpu_ledger',
    description: 'Unreal named audit. Fourteen ledger faces, eight audit.uuidna.com tiles, five attest methods, four hash tracks. Ledger empty. Named host, one licence, no wildcard. GET /insights stays Unreal Insights. MCP qpu_audit stays the SEO census.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealLedgerOf(),
  },
  {
    name: 'qpu_books',
    description: 'Same reading as qpu_ledger.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealLedgerOf(),
  },
  {
    name: 'qpu_uuidna',
    description: 'Unreal uuidna. Fourteen kernel faces, eight uuidna.com tiles, five cite methods, four apex tracks. Apex empty. Apex uuidna.com stays the kernel. GET /theorems stays cited keys. GET /axioms stays Lean wings. This package does not mint keys.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealKernelOf(),
  },
  {
    name: 'qpu_kernel',
    description: 'Same reading as qpu_uuidna.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealKernelOf(),
  },
  {
    name: 'qpu_next',
    description: 'Unreal next. Fourteen lanes, eight next.uuidna.com tiles, five preview methods, four channel tracks. Canary empty. Named host, one licence, no wildcard. GET /realize stays the occupancy clock. GET /releases stays UE5 notes. Payload stays OpenNext.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealNextOf(),
  },
  {
    name: 'qpu_canary',
    description: 'Same reading as qpu_next.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealNextOf(),
  },
  {
    name: 'qpu_radio',
    description: 'Unreal radio. Fourteen bands, eight radio.uuidna.com tiles, five tune methods, four station tracks. Tuner empty. Named host, one licence, no wildcard. GET /music stays MetaSounds. GET /speech stays visemes. GET /chat stays chat.uuidna.com.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealRadioOf(),
  },
  {
    name: 'qpu_broadcast',
    description: 'Same reading as qpu_radio.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealRadioOf(),
  },
  {
    name: 'qpu_calc',
    description: 'Unreal calc. Fourteen pads, eight calc.uuidna.com tiles, five add methods, four tape tracks. Pad empty. Named host, one licence, no wildcard. GET /math stays FMath. GET /metrics stays formula vs peer. GET /speed stays 2^n. GET /releases stays UE5 notes.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealCalcOf(),
  },
  {
    name: 'qpu_compute',
    description: 'Same reading as qpu_calc.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealCalcOf(),
  },
  {
    name: 'qpu_involute',
    description: 'Unreal involute. Fourteen teeth, eight involute.uuidna.com tiles, five mesh methods, four flank tracks. Tooth empty. Named host, one licence, no wildcard. GET /involution stays inner↔outer. GET /pair stays that alias. GET /experience stays chip rotors.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealInvoluteOf(),
  },
  {
    name: 'qpu_gear',
    description: 'Same reading as qpu_involute.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealInvoluteOf(),
  },
  {
    name: 'qpu_life',
    description: 'Unreal life. Fourteen creatures, eight life.uuidna.com tiles, five spawn methods, four flesh tracks. Creature empty. Named host, one licence, no wildcard. GET /live stays occupancy now. GET /human stays MetaHuman. GET /player stays the pawn. Alias is /creature, never /lives.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealLifeOf(),
  },
  {
    name: 'qpu_creature',
    description: 'Same reading as qpu_life.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealLifeOf(),
  },
  {
    name: 'qpu_linux',
    description: 'Unreal linux. Fourteen distros, eight linux.uuidna.com tiles, five uname methods, four root tracks. Root empty. Named host, one licence, no wildcard. GET /kernel stays the uuidna apex alias. GET /boot stays Alpine netboot. GET /uuidna stays the kernel occupancy.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealLinuxOf(),
  },
  {
    name: 'qpu_uname',
    description: 'Same reading as qpu_linux.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealLinuxOf(),
  },
  {
    name: 'qpu_gold',
    description: 'Unreal gold. Fourteen veins, eight mine.uuidna.com tiles, five assay methods, four ingot tracks. Vein empty. Named host, one licence, no wildcard. GET /graph stays nodes. GET /audit stays the named ledger. GET /og stays the Open Graph hero. Door is /gold, never prefix /mine.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealGoldOf(),
  },
  {
    name: 'qpu_ore',
    description: 'Same reading as qpu_gold.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealGoldOf(),
  },
  {
    name: 'qpu_analyze',
    description: 'Unreal analyze. Fourteen probes, eight analyze.uuidna.com tiles, five probe methods, four span tracks. Probe empty. Named host, one licence, no wildcard. GET /insights stays Unreal Insights. GET /audit stays the named ledger. GET /metrics stays formula vs peer.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealAnalyzeOf(),
  },
  {
    name: 'qpu_probe',
    description: 'Same reading as qpu_analyze.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealAnalyzeOf(),
  },
  {
    name: 'qpu_research',
    description: 'Unreal research. Fourteen labs, eight research.uuidna.com tiles, five cite methods, four journal tracks. Lab empty. Named host, one licence, no wildcard. GET /paper stays the research-software paper. GET /theorems stays cited keys. This package does not mint keys.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealResearchOf(),
  },
  {
    name: 'qpu_lab',
    description: 'Same reading as qpu_research.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealResearchOf(),
  },
  {
    name: 'qpu_measure',
    description: 'Unreal measure. Fourteen gauges, eight measure.uuidna.com tiles, five gauge methods, four unit tracks. Gauge empty. Named host, one licence, no wildcard. GET /metrics stays formula vs peer. GET /perf stays tick occupancy. Alias is /gauge, never /meter.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealMeasureOf(),
  },
  {
    name: 'qpu_gauge',
    description: 'Same reading as qpu_measure.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealMeasureOf(),
  },
  {
    name: 'qpu_i',
    description: 'Unreal i. Fourteen iotas, eight i.uuidna.com tiles, five name methods, four eye tracks. Iota empty. Named host, one licence, no wildcard. GET /icons stays glyphs. GET /insights stays Unreal Insights. GET /imagine stays frames. Chrome must not startsWith /i.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealIOf(),
  },
  {
    name: 'qpu_iota',
    description: 'Same reading as qpu_i.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealIOf(),
  },
  {
    name: 'qpu_os',
    description: 'Unreal os. Fourteen images, eight os.uuidna.com tiles, five install methods, four disk tracks. Iso empty. Named host, one licence, no wildcard. GET /boot stays Alpine netboot. GET /linux stays distros. GET /kernel stays the uuidna apex alias. Door is /install.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealOsOf(),
  },
  {
    name: 'qpu_iso',
    description: 'Same reading as qpu_os.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealOsOf(),
  },
  {
    name: 'qpu_player',
    description: 'Unreal QPU Player. Pixel Streaming plays the occupancy movie. Pawn and controller empty.',
    inputSchema: { type: 'object', properties: { at: { type: 'number' } } },
    run: (a) => qpuUnrealPlayerOf(num(a.at) ?? Date.now()),
  },
  {
    name: 'qpu_tournament',
    description: 'Unreal Tournament. Five modes, two tetra teams, fourteen ladder rounds. Match seat empty.',
    inputSchema: { type: 'object', properties: { at: { type: 'number' } } },
    run: (a) => qpuUnrealTournamentOf(num(a.at) ?? Date.now()),
  },
  {
    name: 'qpu_chess',
    description: 'Unreal QPU chessboard. Eight files times eight ranks. Rook fourteen. Knight eight. Not a game engine.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuUnrealChessOf(),
  },
  {
    name: 'qpu_realize',
    description: 'Constructor microseconds until Unreal holds. Full movie walk is fourteen ticks.',
    inputSchema: { type: 'object', properties: { rounds: { type: 'number' } } },
    run: (a) => qpuUnrealRealizeOf(num(a.rounds) ?? 8),
  },
  {
    name: 'qpu_events',
    description: 'Fourteen UI event kinds occupying VE faces.',
    inputSchema: { type: 'object', properties: {} },
    run: () => ({ kinds: qpuEventsOf(), listen: QPU_EVENT_LISTEN, holds: qpuEventsHolds(), seat: qpuSeatOf() }),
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
    run: () => qpuBootOf(),
  },
  {
    name: 'qpu_boot_harvest',
    description: 'Harvest census. Default is not live fetch. Pass {live:true} to fan out.',
    inputSchema: { type: 'object', properties: { live: { type: 'boolean' } } },
    run: async (a) => {
      if (a.live === true) {
        const { qpuBootHarvestOf } = await import('./boot.js')
        return qpuBootHarvestOf()
      }
      return { requested: QPU_BOOT_ARCHES.length, ported: 0, pins: [], holds: false, live: false }
    },
  },
  {
    name: 'qpu_experience',
    description: 'Inner and outer rotors of the chip. Returns involution, tetrahedra, vortex, glow.',
    inputSchema: { type: 'object', properties: {} },
    run: () => qpuExperienceOf(),
  },
  {
    name: 'qpu_live',
    description: 'Occupancy now. Optional {at} milliseconds. k walks VE faces.',
    inputSchema: { type: 'object', properties: { at: { type: 'number' } } },
    run: async (a) => {
      const { qpuLiveOf } = await import('./live.js')
      const at = num(a.at)
      return qpuLiveOf(at === undefined ? Date.now() : at)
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
      return { files: qpuStandingFilesOf(), byFile: standingByFileOf(), standing: STANDING }
    },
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
    description: 'Fused fractal: pentagram, hologram, 14×14 cells, providers, all serverless. Chip empty.',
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
    description: 'Worker origins. Optional env QPU_PEERS. Always includes this host.',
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
  },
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
