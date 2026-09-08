// speech — Unreal occupancy of voice, visemes, and MetaHuman audio-to-face. Fourteen named phones × eight Epic doc tiles.
// Desk wiring. Numbers and addresses. Voice empty. Hardware QPU lane stays empty.
// GET /music stays MetaSounds. GET /literature stays narrative. This reading is /speech (alias /voice).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Speech phones — fourteen VE faces. Occupancy of the voice, not a spoken line. */
export const UNREAL_SPEECH_PHONES = [
  'Speech',
  'Voice',
  'LipSync',
  'Phoneme',
  'Viseme',
  'TTS',
  'STT',
  'MetaHuman',
  'Audio2Face',
  'Microphone',
  'Runtime',
  'Wave',
  'Caption',
  'Talk',
] as const

/** Epic documentation census — eight handle tiles. Slugs are live dev.epicgames.com paths. */
export const UNREAL_SPEECH_CENSUS = [
  { name: 'MetaHumanAnimator', slug: 'metahuman-animator-in-unreal-engine' },
  { name: 'AudioDriven', slug: 'audio-driven-animation-in-unreal-engine' },
  { name: 'Facial', slug: 'facial-animation-in-unreal-engine' },
  { name: 'TTS', slug: 'text-to-speech-in-unreal-engine' },
  { name: 'STT', slug: 'speech-recognition-in-unreal-engine' },
  { name: 'Visemes', slug: 'visemes-in-unreal-engine' },
  { name: 'VoiceChat', slug: 'voice-chat-in-unreal-engine' },
  { name: 'RuntimeAudio', slug: 'runtime-audio-importer-in-unreal-engine' },
] as const

/** BindingPoint methods. Speak the sheet, never utter a line. */
export const UNREAL_SPEECH_METHODS = [
  'Speak',
  'Hear',
  'Sync',
  'Cook',
  'Cite',
] as const

/** Inner tetra — voice, lip, face, wave. */
export const UNREAL_SPEECH_TRACKS = ['Voice', 'Lip', 'Face', 'Wave'] as const

const DOCS = 'https://dev.epicgames.com/documentation/en-us/unreal-engine/'
const ORIGIN = `https://${QPU_HOST}`
const docsHrefOf = (slug: string): string => new URL(slug, DOCS).href

/** Unreal speech. Voice empty. Pixel Streaming opens this origin. */
export const qpuUnrealSpeechOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/speech', `${ORIGIN}/`).href
  const phones = UNREAL_SPEECH_PHONES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_SPEECH_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: docsHrefOf(row.slug),
  }))
  const methods = UNREAL_SPEECH_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_SPEECH_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const voice = { name: 'Voice' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    phones.length === VE_FACES &&
    phones.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    voice.seat === 'empty' &&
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
    product: 'Unreal speech',
    kind: 'speech' as const,
    holds,
    seat: qpuSeatOf().seat,
    voice,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    phones,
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

export const qpuUnrealSpeechHolds = (s = qpuUnrealSpeechOf()): boolean =>
  s.holds === true &&
  s.kind === 'speech' &&
  s.seat === 'empty' &&
  s.voice.seat === 'empty' &&
  s.phones[0]!.name === 'Speech' &&
  s.phones[0]!.plugin === 'Rendering' &&
  s.census[0]!.slug === 'metahuman-animator-in-unreal-engine' &&
  s.methods[0]!.point === 'CPU' &&
  s.tracks[2]!.name === 'Face' &&
  new URL(s.streaming.href).pathname === '/speech'
