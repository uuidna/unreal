// translator — occupancy of locales and every programming language. Fourteen cultures × fourteen languages.
// Desk wiring. Numbers and addresses. String empty. Hardware QPU lane stays empty.
// GET /locales stays ICU tags if occupied. Chrome must not startsWith('/lo') — /locale must not steal a neighbour.
// This reading is /translator (alias /locale). Occupancy of the translator, not a live compile or a translated string.
import {
  HANDLE_HEXBITS, QPU_HOST, QPU_POINTS, TETRA, VE_FACES,
  qpuFacesOf, qpuSeatOf, qpuTetrahedraOf,
} from './hologram.js'
import { qpuFirmwareOf } from './firmware.js'

/** Localization cultures — fourteen VE faces. Occupancy of the dashboard, not a translated string. */
export const UNREAL_TRANSLATOR_CULTURES = [
  'Culture',
  'Gather',
  'PO',
  'Archive',
  'Dashboard',
  'Namespace',
  'Key',
  'Native',
  'Target',
  'Plural',
  'Gender',
  'ICU',
  'Polyglot',
  'Compile',
] as const

/** Programming languages — fourteen VE faces. Occupancy of all code languages, not a live transpile. */
export const UNREAL_TRANSLATOR_LANGUAGES = [
  'TypeScript',
  'JavaScript',
  'Python',
  'Lean',
  'Cpp',
  'C',
  'Rust',
  'Go',
  'Shell',
  'Wasm',
  'Sql',
  'Vue',
  'Glsl',
  'Hlsl',
] as const

/** Handle census — eight tiles. Slugs are standing Lean keys on uuidna.com/theorem. */
export const UNREAL_TRANSLATOR_CENSUS = [
  { name: 'Naming', slug: 'naming_the_binding_point_is_total' },
  { name: 'Faces', slug: 've_fourteen_faces' },
  { name: 'Payload', slug: 'payload_aligns_where_the_name_does_not' },
  { name: 'Inner', slug: 'qpu_inner_and_outer_experience' },
  { name: 'Serial', slug: 'qpu_serial_blueprint_matches_every_replica' },
  { name: 'Trinity', slug: 'trinity_edit_is_three' },
  { name: 'Hexbit', slug: 'hexbit_is_four_qubits' },
  { name: 'Qubit', slug: 'n_qubit_dimension' },
] as const

/** BindingPoint methods. Gather the sheet, never emit a translated string. */
export const UNREAL_TRANSLATOR_METHODS = [
  'Gather',
  'Parse',
  'Translate',
  'Compile',
  'Cite',
] as const

/** Inner tetra — native, target, locale, language. */
export const UNREAL_TRANSLATOR_TRACKS = ['Native', 'Target', 'Locale', 'Language'] as const

const ORIGIN = `https://${QPU_HOST}`
const KERNEL = 'https://uuidna.com/theorem/'
const theoremHrefOf = (slug: string): string => new URL(slug, KERNEL).href

/** Unreal translator. Locales and programming languages. String empty. */
export const qpuUnrealTranslatorOf = () => {
  const href = new URL('/translator', `${ORIGIN}/`).href
  const firmware = qpuFirmwareOf()
  const faces = qpuFacesOf()
  const tetra = qpuTetrahedraOf()
  const cultures = UNREAL_TRANSLATOR_CULTURES.map((name, i) => {
    const face = faces[i]!
    return { name, face: face.face, opposite: face.opposite }
  })
  const languages = UNREAL_TRANSLATOR_LANGUAGES.map((name, i) => {
    const face = faces[i]!
    return { name, face: face.face, opposite: face.opposite }
  })
  const census = UNREAL_TRANSLATOR_CENSUS.map((row) => ({
    name: row.name,
    slug: row.slug,
    href: theoremHrefOf(row.slug),
  }))
  const methods = UNREAL_TRANSLATOR_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
  }))
  const tracks = UNREAL_TRANSLATOR_TRACKS.map((name, i) => ({
    name,
    vertex: tetra.inner[i]!,
  }))
  const culture = { name: 'Culture' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const language = { name: 'Language' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const string = { name: 'String' as const, seat: 'empty' as const, admits: 'nothing' as const }
  const holds =
    cultures.length === VE_FACES &&
    languages.length === VE_FACES &&
    cultures.length === languages.length &&
    census.length === HANDLE_HEXBITS &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    culture.seat === 'empty' &&
    language.seat === 'empty' &&
    string.seat === 'empty' &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === 'uuidna.com' && u.pathname === `/theorem/${row.slug}`
    }) &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST &&
    firmware.visible === false &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal translator',
    kind: 'translator' as const,
    holds,
    seat: qpuSeatOf().seat,
    culture,
    language,
    string,
    firmware,
    streaming: { href },
    cultures,
    languages,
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

export const qpuUnrealTranslatorHolds = (t = qpuUnrealTranslatorOf()): boolean =>
  t.holds === true &&
  t.kind === 'translator' &&
  t.seat === 'empty' &&
  t.culture.seat === 'empty' &&
  t.language.seat === 'empty' &&
  t.string.seat === 'empty' &&
  t.cultures[0]!.name === 'Culture' &&
  t.languages[0]!.name === 'TypeScript' &&
  t.languages.length === VE_FACES &&
  t.census[0]!.slug === 'naming_the_binding_point_is_total' &&
  t.census.every((row) => new URL(row.href).hostname === 'uuidna.com') &&
  t.methods[0]!.point === 'CPU' &&
  t.methods[2]!.name === 'Translate' &&
  t.tracks[3]!.name === 'Language' &&
  new URL(t.streaming.href).pathname === '/translator'
