// unreal — Unreal QPU Engine. Epic widths occupy the hologram. UnrealEditor stays empty.
// Desk wiring. Numbers and addresses. Hardware QPU lane stays empty.
// GET /experience stays inner↔outer rotors. GET /environment stays fused providers. GET /events stays the live ticker. Chrome startsWith('/engine') does not steal those. Named host is engine.uuidna.com. This reading is /unreal (alias /engine).
import {
  BASE, HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES,
  qpuExperienceHolds, qpuExperienceOf, qpuFacesOf, qpuSeatOf, qpuTetrahedraOf,
} from './hologram.js'

/** Epic .uplugin Category strings — fourteen VE faces. */
export const UNREAL_PLUGINS = [
  'Rendering',
  'Physics',
  'Networking',
  'Audio',
  'Input',
  'Animation',
  'Editor',
  'Scripting',
  'UI',
  'Media',
  'Online',
  'MovieScene',
  'Messaging',
  'Other',
] as const

/** Automation window filters — eight handle tiles. */
export const UNREAL_FILTERS = [
  'Smoke',
  'Engine',
  'Editor',
  'Product',
  'Performance',
  'Stress',
  'Standard',
  'Negative',
] as const

/** Play-in-editor contexts — BindingPoint pentagram. */
export const UNREAL_PLAY = [
  'SelectedViewport',
  'MobilePreview',
  'NewEditorWindow',
  'Simulate',
  'StandaloneGame',
] as const

/** Pixel Streaming tracks — one tetrahedron. */
export const UNREAL_STREAMS = ['Video', 'Audio', 'Data', 'Input'] as const

/** Named engine host — one licence, no wildcard. Census asserts URL shape, not a live HTTP 200. */
export const UNREAL_ENGINE_HOST = 'engine.uuidna.com'

/** Live https census — eight handle tiles on one host. Pathnames are engine.uuidna.com doors. */
export const UNREAL_ENGINE_CENSUS = [
  { name: 'Unreal', slug: 'unreal' },
  { name: 'Editor', slug: 'editor' },
  { name: 'Pixel', slug: 'pixel' },
  { name: 'Stream', slug: 'stream' },
  { name: 'Plugin', slug: 'plugin' },
  { name: 'Play', slug: 'play' },
  { name: 'Firmware', slug: 'firmware' },
  { name: 'WellKnown', slug: '.well-known/engine.json' },
] as const

const ORIGIN = `https://${QPU_HOST}`
const ENGINE = `https://${UNREAL_ENGINE_HOST}/`
const engineHrefOf = (slug: string): string => new URL(slug, ENGINE).href

/** VitePress is the cooked editor: firmware, not a visible docs skin. */
export const qpuFirmwareOf = () => ({
  name: 'vitepress' as const,
  role: 'editor' as const,
  visible: false as const,
  assets: 'docs/.vitepress/dist',
  host: QPU_HOST,
})

/** Unreal QPU Engine. Pixel Streaming / WebBrowserWidget open this origin. Editor seat empty. */
export const qpuUnrealEngineOf = () => {
  const experience = qpuExperienceOf()
  const tetra = qpuTetrahedraOf()
  const href = new URL('/', `${ORIGIN}/`).href
  const plugins = UNREAL_PLUGINS.map((name, i) => {
    const face = qpuFacesOf()[i]!
    return { name, face: face.face, opposite: face.opposite }
  })
  const play = UNREAL_PLAY.map((name, i) => ({ name, point: QPU_POINTS[i]! }))
  const streams = UNREAL_STREAMS.map((name, i) => ({ name, vertex: tetra.inner[i]! }))
  const firmware = qpuFirmwareOf()
  const editor = {
    name: 'UnrealEditor' as const,
    seat: 'empty' as const,
    admits: 'nothing' as const,
    host: UNREAL_ENGINE_HOST,
  }
  const census = UNREAL_ENGINE_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: engineHrefOf(row.slug),
  }))
  const holds =
    plugins.length === VE_FACES &&
    UNREAL_FILTERS.length === HANDLE_HEXBITS &&
    census.length === HANDLE_HEXBITS &&
    census.length === UNREAL_FILTERS.length &&
    play.length === QPU_POINTS.length &&
    streams.length === TETRA &&
    editor.seat === 'empty' &&
    editor.host === UNREAL_ENGINE_HOST &&
    firmware.visible === false &&
    firmware.name === 'vitepress' &&
    new URL(href).protocol === 'https:' &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === UNREAL_ENGINE_HOST && u.pathname === `/${row.slug}`
    }) &&
    qpuExperienceHolds() &&
    experience.involution &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal QPU Engine',
    kind: 'unreal' as const,
    holds,
    editor,
    firmware,
    runtime: {
      worker: 'uuidna-unreal' as const,
      host: QPU_HOST,
      href,
    },
    streaming: {
      name: 'PixelStreaming' as const,
      widget: 'WebBrowserWidget' as const,
      href,
    },
    plugins,
    census,
    automation: [...UNREAL_FILTERS],
    play,
    streams,
    experience,
    chip: qpuSeatOf(),
    faces: VE_FACES,
    handle: HANDLE_HEXBITS,
    pentagram: QPU_POINTS.length,
    tetra: TETRA,
    base: BASE,
  }
}

export const qpuUnrealEngineHolds = (engine = qpuUnrealEngineOf()): boolean =>
  engine.holds === true &&
  engine.kind === 'unreal' &&
  engine.editor.seat === 'empty' &&
  engine.editor.host === UNREAL_ENGINE_HOST &&
  engine.census[0]!.slug === 'unreal' &&
  engine.census.every((row) => new URL(row.href).hostname === UNREAL_ENGINE_HOST) &&
  engine.automation.length === HANDLE_HEXBITS
