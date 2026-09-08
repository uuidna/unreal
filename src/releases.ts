// releases — Unreal occupancy of Epic release notes. Fourteen named features × eight UE5 tiles.
// Desk wiring. Numbers and addresses. Channel empty. Hardware QPU lane stays empty.
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named release features — fourteen VE faces. Occupancy of the notes, not a live binary. */
export const UNREAL_RELEASE_FEATURES = [
  'Nanite',
  'Lumen',
  'VirtualShadowMaps',
  'WorldPartition',
  'Chaos',
  'MetaSounds',
  'ControlRig',
  'Sequencer',
  'Niagara',
  'MotionMatching',
  'Substrate',
  'MegaLights',
  'Verse',
  'Editor',
] as const

/** Epic UE5 release-note census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_RELEASE_CENSUS = [
  { name: 'UE50', slug: 'unreal-engine-5-0-release-notes' },
  { name: 'UE51', slug: 'unreal-engine-5-1-release-notes' },
  { name: 'UE52', slug: 'unreal-engine-5-2-release-notes' },
  { name: 'UE53', slug: 'unreal-engine-5-3-release-notes' },
  { name: 'UE54', slug: 'unreal-engine-5-4-release-notes' },
  { name: 'UE55', slug: 'unreal-engine-5-5-release-notes' },
  { name: 'UE56', slug: 'unreal-engine-5-6-release-notes' },
  { name: 'UE57', slug: 'unreal-engine-5-7-release-notes' },
] as const

/** BindingPoint methods. Cite the notes, never ship a build. */
export const UNREAL_RELEASE_METHODS = [
  'Note',
  'Tag',
  'Branch',
  'Ship',
  'Cite',
] as const

/** Inner tetra — preview, release, hotfix, source. Pixel Streaming tracks. */
export const UNREAL_RELEASE_TRACKS = ['Preview', 'Release', 'Hotfix', 'Source'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal releases. Channel empty. Pixel Streaming opens this origin. */
export const qpuUnrealReleasesOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/releases', `${ORIGIN}/`).href
  const features = UNREAL_RELEASE_FEATURES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_RELEASE_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_RELEASE_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_RELEASE_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const channel = { name: 'Channel' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    features.length === VE_FACES &&
    features.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    channel.seat === 'empty' &&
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
    product: 'Unreal releases',
    kind: 'releases' as const,
    holds,
    seat: qpuSeatOf().seat,
    channel,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    features,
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

export const qpuUnrealReleasesHolds = (r = qpuUnrealReleasesOf()): boolean =>
  r.holds === true &&
  r.kind === 'releases' &&
  r.seat === 'empty' &&
  r.channel.seat === 'empty' &&
  r.features[0]!.name === 'Nanite' &&
  r.features[0]!.plugin === 'Rendering' &&
  r.census[0]!.slug === 'unreal-engine-5-0-release-notes' &&
  r.methods[0]!.point === 'CPU' &&
  r.tracks[0]!.name === 'Preview' &&
  new URL(r.streaming.href).pathname === '/releases'
