// music — Unreal occupancy of MetaSounds and the audio mixer. Fourteen named graphs × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Score empty. Hardware QPU lane stays empty.
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Audio graphs — fourteen VE faces. Occupancy of the score, not a playing mix. */
export const UNREAL_MUSIC_GRAPHS = [
  'MetaSound',
  'SoundCue',
  'Mixer',
  'Submix',
  'Attenuation',
  'SoundClass',
  'Modulation',
  'Quartz',
  'MIDI',
  'Harmonix',
  'Reverb',
  'Occlusion',
  'Concurrency',
  'Wave',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_MUSIC_CENSUS = [
  { name: 'MetaSounds', slug: 'metasounds-in-unreal-engine' },
  { name: 'SoundCues', slug: 'sound-cues-in-unreal-engine' },
  { name: 'Audio', slug: 'audio' },
  { name: 'Mixer', slug: 'audio-mixer-in-unreal-engine' },
  { name: 'Modulation', slug: 'audio-modulation-in-unreal-engine' },
  { name: 'Quartz', slug: 'quartz-in-unreal-engine' },
  { name: 'SoundClasses', slug: 'sound-classes-in-unreal-engine' },
  { name: 'Attenuation', slug: 'sound-attenuation-in-unreal-engine' },
] as const

/** BindingPoint methods. Mix the sheet, never play a mix. */
export const UNREAL_MUSIC_METHODS = [
  'Mix',
  'Cue',
  'Modulate',
  'Cook',
  'Cite',
] as const

/** Inner tetra — metasound, cue, mixer, midi. */
export const UNREAL_MUSIC_TRACKS = ['MetaSound', 'Cue', 'Mixer', 'MIDI'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal music. Score empty. Pixel Streaming opens this origin. */
export const qpuUnrealMusicOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/music', `${ORIGIN}/`).href
  const graphs = UNREAL_MUSIC_GRAPHS.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_MUSIC_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_MUSIC_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_MUSIC_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const score = { name: 'Score' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    graphs.length === VE_FACES &&
    graphs.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    score.seat === 'empty' &&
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
    product: 'Unreal music',
    kind: 'music' as const,
    holds,
    seat: qpuSeatOf().seat,
    score,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    graphs,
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

export const qpuUnrealMusicHolds = (m = qpuUnrealMusicOf()): boolean =>
  m.holds === true &&
  m.kind === 'music' &&
  m.seat === 'empty' &&
  m.score.seat === 'empty' &&
  m.graphs[0]!.name === 'MetaSound' &&
  m.graphs[0]!.plugin === 'Rendering' &&
  m.census[0]!.slug === 'metasounds-in-unreal-engine' &&
  m.methods[0]!.point === 'CPU' &&
  m.tracks[2]!.name === 'Mixer' &&
  new URL(m.streaming.href).pathname === '/music'
