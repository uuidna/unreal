// perf — Unreal occupancy of tick, frame, and stat-unit speed. Fourteen named ticks × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Tick empty. Hardware QPU lane stays empty.
// GET /speed stays constructor occupancy vs 2^n. GET /metrics stays formula vs peer. GET /quality stays presets. GET /insights stays Insights. GET /scale stays serverless. This reading is /perf (alias /fps).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Speed ticks — fourteen VE faces. Occupancy of the tick, not a measured frame time. */
export const UNREAL_SPEED_TICKS = [
  'Tick',
  'Frame',
  'Stat',
  'Unit',
  'Game',
  'Draw',
  'RHI',
  'GPU',
  'Hitch',
  'Budget',
  'Profile',
  'Counter',
  'Archive',
  'Cite',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_SPEED_CENSUS = [
  { name: 'StatUnit', slug: 'stat-unit-in-unreal-engine' },
  { name: 'FrameRate', slug: 'frame-rate-in-unreal-engine' },
  { name: 'GameThread', slug: 'game-thread-in-unreal-engine' },
  { name: 'RenderThread', slug: 'render-thread-in-unreal-engine' },
  { name: 'RHIThread', slug: 'rhi-thread-in-unreal-engine' },
  { name: 'Hitches', slug: 'hitch-detection-in-unreal-engine' },
  { name: 'GPUProfiler', slug: 'gpu-profiler-in-unreal-engine' },
  { name: 'PerfGuide', slug: 'performance-guide-in-unreal-engine' },
] as const

/** BindingPoint methods. Budget the tick, never sample a frame. */
export const UNREAL_SPEED_METHODS = [
  'Tick',
  'Budget',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — game, draw, gpu, hitch. */
export const UNREAL_SPEED_TRACKS = ['Game', 'Draw', 'GPU', 'Hitch'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal speed. Tick empty. Pixel Streaming opens this origin. */
export const qpuUnrealSpeedOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/perf', `${ORIGIN}/`).href
  const ticks = UNREAL_SPEED_TICKS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_SPEED_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_SPEED_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_SPEED_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const tick = { name: 'Tick' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    ticks.length === VE_FACES &&
    ticks.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    tick.seat === 'empty' &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === 'dev.epicgames.com' && u.pathname === `/documentation/en-us/unreal-engine/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal speed',
    kind: 'perf' as const,
    holds,
    seat: qpuSeatOf().seat,
    tick,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    ticks,
    census,
    methods,
    tracks,
    chip: qpuSeatOf(),
    faces: VE_FACES,
    handle: HANDLE_HEXBITS,
    pentagram: QPU_POINTS.length,
    tetra: TETRA,
  }
}

export const qpuUnrealSpeedHolds = (s = qpuUnrealSpeedOf()): boolean =>
  s.holds === true &&
  s.kind === 'perf' &&
  s.seat === 'empty' &&
  s.tick.seat === 'empty' &&
  s.ticks[0]!.name === 'Tick' &&
  s.ticks[0]!.plugin === 'Rendering' &&
  s.census[0]!.slug === 'stat-unit-in-unreal-engine' &&
  s.methods[0]!.point === 'CPU' &&
  s.tracks[2]!.name === 'GPU' &&
  new URL(s.streaming.href).pathname === '/perf'
