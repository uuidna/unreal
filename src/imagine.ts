// imagine — Unreal occupancy of the named imagine host. Fourteen named frames × eight imagine.uuidna.com tiles.
// Desk wiring. Numbers and addresses. Frame empty. Hardware QPU lane stays empty.
// GET /art stays lookdev. GET /og stays the Open Graph hero. GET /cdn stays cdn.uuidna.com. GET /icons stays Slate marks. GET /human stays MetaHuman. This reading is /imagine (alias /vision).
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_PLUGINS, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Named imagine host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_IMAGINE_HOST = 'imagine.uuidna.com'

/** Imagine frames — fourteen VE faces. Occupancy of the frame, not a generated still. */
export const UNREAL_IMAGINE_FRAMES = [
  'Prompt',
  'Frame',
  'Shot',
  'Camera',
  'Lens',
  'Light',
  'Style',
  'Seed',
  'Latent',
  'Decode',
  'Upscale',
  'Film',
  'Archive',
  'Cite',
] as const

/** Live https census — eight handle tiles on one host. Pathnames are imagine.uuidna.com doors. */
export const UNREAL_IMAGINE_CENSUS = [
  { name: 'Prompt', slug: 'prompt' },
  { name: 'Frame', slug: 'frame' },
  { name: 'Shot', slug: 'shot' },
  { name: 'Camera', slug: 'camera' },
  { name: 'Seed', slug: 'seed' },
  { name: 'Decode', slug: 'decode' },
  { name: 'Og', slug: 'og.svg' },
  { name: 'WellKnown', slug: '.well-known/imagine.json' },
] as const

/** BindingPoint methods. Prompt the frame, never decode a still. */
export const UNREAL_IMAGINE_METHODS = [
  'Prompt',
  'Decode',
  'Cook',
  'Cite',
  'Bind',
] as const

/** Inner tetra — prompt, frame, shot, seed. */
export const UNREAL_IMAGINE_TRACKS = ['Prompt', 'Frame', 'Shot', 'Seed'] as const

const IMAGINE = `https://${UNREAL_IMAGINE_HOST}/`
const ORIGIN = `https://${QPU_HOST}`
const imagineHrefOf = (slug: string): string => new URL(slug, IMAGINE).href

/** Unreal imagine. Frame empty. Pixel Streaming opens this origin. */
export const qpuUnrealImagineOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/imagine', `${ORIGIN}/`).href
  const frames = UNREAL_IMAGINE_FRAMES.map((name, i) => ({
    name,
    plugin: UNREAL_PLUGINS[i]!,
    face: engine.plugins[i]!.face,
    opposite: engine.plugins[i]!.opposite,
  }))
  const census = UNREAL_IMAGINE_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: imagineHrefOf(row.slug),
  }))
  const methods = UNREAL_IMAGINE_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_IMAGINE_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const frame = { name: 'Frame' as const, seat: 'empty' as const, admits: 'nothing' as const, host: UNREAL_IMAGINE_HOST }
  const holds =
    frames.length === VE_FACES &&
    frames.length === engine.plugins.length &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    frame.seat === 'empty' &&
    frame.host === UNREAL_IMAGINE_HOST &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_IMAGINE_HOST && u.pathname === `/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal imagine',
    kind: 'imagine' as const,
    holds,
    seat: qpuSeatOf().seat,
    frame,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    frames,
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

export const qpuUnrealImagineHolds = (i = qpuUnrealImagineOf()): boolean =>
  i.holds === true &&
  i.kind === 'imagine' &&
  i.seat === 'empty' &&
  i.frame.seat === 'empty' &&
  i.frame.host === UNREAL_IMAGINE_HOST &&
  i.frames[0]!.name === 'Prompt' &&
  i.frames[0]!.plugin === 'Rendering' &&
  i.census[0]!.slug === 'prompt' &&
  i.census.every((row) => new URL(row.href).hostname === UNREAL_IMAGINE_HOST) &&
  i.methods[0]!.point === 'CPU' &&
  i.tracks[3]!.name === 'Seed' &&
  new URL(i.streaming.href).pathname === '/imagine'
