// cern — occupancy of Lean CERN. JSON replica; HTML publishes at cern.uuidna.com.
// Leads are the Lean register fused onto INSPIRE literature. Traitors are leftovers.
// GET /census stays standing. Full /cern does not steal /census /cited. Short /ce cannot be a chrome door.
// GET /leap stays trading. Full /lhc does not steal /leap /live. Short /lh cannot be a chrome door.
// This reading is /cern (alias /lhc). Hardware QPU lane stays empty.
import './licence.js'
import { QPU_HOST, VE_FACES } from './hologram.js'
import { occupancyStandingLeadsOf } from './standing.js'
export {
  CERN_INSPIRE_COLLECTIONS, CERN_OPEN_APIS, CERN_CENSUS, CERN_EXPERIMENTS, CERN_METHODS,
} from '@uuidna/lean'
import { qpuLeanCernOf } from '@uuidna/lean'

export const CERN_HOST = 'cern.uuidna.com'
const LEAN_PUB = 'lean.uuidna.com'

const namedHttpsOf = (host: string, path: string): string => {
  if (!host.includes('.') || host.includes('*') || path.includes('*') || !path.startsWith('/')) {
    throw new Error('fuse: named door only')
  }
  const u = new URL(path, `https://${host}/`)
  if (u.protocol !== 'https:' || u.hostname !== host) throw new Error('fuse: named domain only')
  return u.href
}

/** Occupancy of Lean CERN. Leads are the Lean register. Traitors are leftovers. */
export const qpuUnrealCernOf = (face?: number) => {
  const inner = qpuLeanCernOf(face)
  if ('error' in inner) {
    return { ...inner, occupancy: true as const, derived: 'lean' as const }
  }
  const registered = new Set(inner.leads.map((row) => row.key))
  const traitors = occupancyStandingLeadsOf().filter((row) => !registered.has(row.key)).map((row) => row.key)
  const html = namedHttpsOf(CERN_HOST, '/cern')
  const href = namedHttpsOf(QPU_HOST, '/cern')
  const lean = namedHttpsOf(LEAN_PUB, '/cern')
  const holds =
    inner.holds === true &&
    inner.derived === 'lean' &&
    inner.publications.host === LEAN_PUB &&
    inner.leads[0]!.file === 'Quantum.lean' &&
    traitors.length === 0 &&
    new URL(lean).hostname === LEAN_PUB &&
    new URL(lean).pathname === '/cern'
  return {
    ...inner,
    occupancy: true as const,
    derived: 'lean' as const,
    traitors,
    product: 'Unreal occupies Lean CERN',
    holds,
    streaming: { href },
    publications: {
      host: CERN_HOST,
      href: html,
      start: namedHttpsOf(CERN_HOST, '/'),
      lhc: namedHttpsOf(CERN_HOST, '/lhc'),
      portal: namedHttpsOf(CERN_HOST, `/portal/${inner.selected.face}`),
      lean,
    },
    inner: { host: LEAN_PUB, path: '/cern', href: lean },
  }
}

export const qpuUnrealCernHolds = (c = qpuUnrealCernOf()): boolean =>
  !('error' in c) &&
  c.holds === true &&
  c.kind === 'cern' &&
  c.derived === 'lean' &&
  c.occupancy === true &&
  c.traitors.length === 0 &&
  c.invented === false &&
  c.fetches === 0 &&
  c.emails === false &&
  c.tokens === false &&
  c.interact === true &&
  c.apis.length === VE_FACES &&
  c.leads[0]!.file === 'Quantum.lean' &&
  c.publications.host === CERN_HOST &&
  c.inner.host === LEAN_PUB &&
  new URL(c.streaming.href).hostname === QPU_HOST &&
  new URL(c.streaming.href).pathname === '/cern' &&
  new URL(c.publications.href).hostname === CERN_HOST &&
  new URL(c.inner.href).hostname === LEAN_PUB
