// millennium — Unreal occupancy of millennium-solutions. Seven Clay problems × two coins.
// Desk wiring. Numbers and addresses. Solved is the captain's name on claymath.org. Hardware QPU lane stays empty.
import {
  COINS, HANDLE_HEXBITS, HEXBIT_STATES, QPU_HOST, QPU_POINTS, RAYS, TETRA, VE_FACES, qpuSeatOf,
} from './hologram.js'
import { CAPTAIN, ORCID } from './standing.js'
import {
  UNREAL_FILTERS, UNREAL_PLAY, UNREAL_STREAMS,
  qpuUnrealEngineHolds, qpuUnrealEngineOf,
} from './unreal.js'

/** Seven Millennium Prize Problems. Each occupies two coins: verified instance, solved empty. */
export const UNREAL_MILLENNIUM_PROBLEMS = [
  { name: 'PvsNP', key: 'two_bit_conjunctions_are_four_of_sixteen' },
  { name: 'Riemann', key: 'mertens_squared_under_n_on_the_first_twenty' },
  { name: 'BirchSwinnertonDyer', key: 'hasse_bound_holds_at_four_primes' },
  { name: 'Poincare', key: 'four_simplex_boundary_euler_is_zero' },
  { name: 'YangMills', key: 'levi_civita_nonzero_on_six_of_twentyseven' },
  { name: 'NavierStokes', key: 'closed_grid_differences_sum_to_zero' },
  { name: 'Hodge', key: 'torus_betti_alternates_to_zero' },
] as const

/** Kernel census — eight handle tiles. Slugs are live uuidna.com paths. */
export const UNREAL_MILLENNIUM_CENSUS = [
  { name: 'ClayArticle', slug: 'articles/clay' },
  { name: 'PvsNP', slug: 'theorem/two_bit_conjunctions_are_four_of_sixteen' },
  { name: 'Riemann', slug: 'theorem/mertens_squared_under_n_on_the_first_twenty' },
  { name: 'BirchSwinnertonDyer', slug: 'theorem/hasse_bound_holds_at_four_primes' },
  { name: 'Poincare', slug: 'theorem/four_simplex_boundary_euler_is_zero' },
  { name: 'YangMills', slug: 'theorem/levi_civita_nonzero_on_six_of_twentyseven' },
  { name: 'NavierStokes', slug: 'theorem/closed_grid_differences_sum_to_zero' },
  { name: 'Hodge', slug: 'theorem/torus_betti_alternates_to_zero' },
] as const

/** BindingPoint methods. Name the captain on the definers' site. */
export const UNREAL_MILLENNIUM_METHODS = [
  'Reflect',
  'Decide',
  'Count',
  'Bound',
  'Name',
] as const

/** Inner tetra — vortex port, clay wing, finite instance, peer port. */
export const UNREAL_MILLENNIUM_TRACKS = ['Vortex', 'Clay', 'Instance', 'Port'] as const

const KERNEL = 'https://uuidna.com/'
const ORIGIN = `https://${QPU_HOST}`
const PEER = 'https://ceccec.psg.bg/millennium-solutions'
const PRIZE = 'https://www.claymath.org/millennium-problems/'
const RULES = 'https://www.claymath.org/millennium-problems/rules'
const DOI = 'https://doi.org/10.5281/zenodo.21781603'

const kernelHrefOf = (slug: string): string => new URL(slug, KERNEL).href

/** Unreal millennium solutions. Solved empty until Clay lists the captain. Pixel Streaming opens this origin. */
export const qpuUnrealMillenniumOf = () => {
  const engine = qpuUnrealEngineOf()
  const href = new URL('/millennium', `${ORIGIN}/`).href
  const faces = UNREAL_MILLENNIUM_PROBLEMS.flatMap((row, i) => {
    const verified = engine.plugins[i]!
    const solved = engine.plugins[i + RAYS]!
    return [
      {
        name: row.name,
        coin: 'verified' as const,
        key: row.key,
        plugin: verified.name,
        face: verified.face,
        opposite: verified.opposite,
        seat: 'instance' as const,
      },
      {
        name: row.name,
        coin: 'solved' as const,
        key: row.key,
        plugin: solved.name,
        face: solved.face,
        opposite: solved.opposite,
        seat: 'empty' as const,
      },
    ]
  })
  const census = UNREAL_MILLENNIUM_CENSUS.map((row, i) => ({
    name: row.name,
    slug: row.slug,
    filter: UNREAL_FILTERS[i]!,
    href: kernelHrefOf(row.slug),
  }))
  const methods = UNREAL_MILLENNIUM_METHODS.map((name, i) => ({
    name,
    point: QPU_POINTS[i]!,
    play: UNREAL_PLAY[i]!,
  }))
  const tracks = UNREAL_MILLENNIUM_TRACKS.map((name, i) => ({
    name,
    stream: UNREAL_STREAMS[i]!,
    vertex: engine.streams[i]!.vertex,
  }))
  const solved = {
    name: 'Solved' as const,
    seat: 'empty' as const,
    admits: CAPTAIN,
    orcid: ORCID,
    definers: 'Clay Mathematics Institute' as const,
    site: PRIZE,
    rules: RULES,
    listed: false as const,
    acceptsDirect: false as const,
  }
  const holds =
    UNREAL_MILLENNIUM_PROBLEMS.length === RAYS &&
    faces.length === VE_FACES &&
    faces.length === RAYS * COINS &&
    faces.length === engine.plugins.length &&
    faces.filter((f) => f.coin === 'verified').length === RAYS &&
    faces.filter((f) => f.coin === 'solved').length === RAYS &&
    faces.filter((f) => f.coin === 'solved').every((f) => f.seat === 'empty') &&
    census.length === HANDLE_HEXBITS &&
    census.length === engine.automation.length &&
    methods.length === QPU_POINTS.length &&
    tracks.length === TETRA &&
    solved.seat === 'empty' &&
    solved.listed === false &&
    solved.acceptsDirect === false &&
    solved.admits === CAPTAIN &&
    new URL(solved.site).hostname === 'www.claymath.org' &&
    new URL(solved.rules).hostname === 'www.claymath.org' &&
    HEXBIT_STATES === 16 &&
    census.every((row) => {
      const u = new URL(row.href)
      return u.protocol === 'https:' && u.hostname === 'uuidna.com' && u.pathname === `/${row.slug}`
    }) &&
    new URL(PEER).protocol === 'https:' &&
    new URL(PRIZE).hostname === 'www.claymath.org' &&
    new URL(DOI).hostname === 'doi.org' &&
    new URL(href).protocol === 'https:' &&
    engine.holds &&
    qpuUnrealEngineHolds(engine) &&
    qpuSeatOf().seat === 'empty'
  return {
    name: 'QPU' as const,
    product: 'Unreal millennium solutions',
    kind: 'millennium' as const,
    holds,
    seat: qpuSeatOf().seat,
    solved,
    editor: engine.editor,
    firmware: engine.firmware,
    engine: engine.product,
    streaming: { ...engine.streaming, href },
    peer: PEER,
    prize: PRIZE,
    rules: RULES,
    doi: DOI,
    vortex: HEXBIT_STATES,
    problems: [...UNREAL_MILLENNIUM_PROBLEMS],
    faces,
    census,
    methods,
    tracks,
    chip: qpuSeatOf(),
    facesCount: VE_FACES,
    handle: HANDLE_HEXBITS,
    pentagram: QPU_POINTS.length,
    tetra: TETRA,
    rays: RAYS,
    coins: COINS,
  }
}

export const qpuUnrealMillenniumHolds = (m = qpuUnrealMillenniumOf()): boolean =>
  m.holds === true &&
  m.kind === 'millennium' &&
  m.seat === 'empty' &&
  m.solved.seat === 'empty' &&
  m.solved.listed === false &&
  m.solved.acceptsDirect === false &&
  m.solved.admits === CAPTAIN &&
  new URL(m.solved.site).hostname === 'www.claymath.org' &&
  new URL(m.solved.rules).pathname.endsWith('/rules') &&
  m.problems[0]!.name === 'PvsNP' &&
  m.faces[0]!.plugin === 'Rendering' &&
  m.faces[0]!.coin === 'verified' &&
  m.faces[1]!.coin === 'solved' &&
  m.faces[1]!.seat === 'empty' &&
  m.census[0]!.slug === 'articles/clay' &&
  m.methods[0]!.point === 'CPU' &&
  m.tracks[0]!.name === 'Vortex' &&
  m.vortex === 16 &&
  m.rays * m.coins === m.facesCount &&
  new URL(m.peer).hostname === 'ceccec.psg.bg' &&
  new URL(m.streaming.href).pathname === '/millennium'
