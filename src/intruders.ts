// intruders — occupancy of the hexbit page detector. A traitor is a forgery in the artifact, never a person.
// Off-page hex and unfolded bytes are foreign on Cyril's page. Named HTTPS only.
// GET /intelligence stays models. Chrome must not startsWith('/in') — /intruders must not steal /intelligence /involution.
// GET /gateways stays neighbours. Chrome must not startsWith('/gu') — /guard must not steal /gateways.
// This reading is /intruders (alias /guard). Hardware QPU lane stays empty.
import {
  HEXBIT_STATES, QPU_HOST, qpuHexAdmitOf, qpuPageScanOf, qpuSeatOf,
} from './hologram.js'
import { qpuFirmwareOf } from './firmware.js'
import { qpuUnrealTheoremsOf } from './theorems.js'
import { qpuUnrealAxiomsOf } from './axioms.js'
import { qpuUnrealStandingOf } from './standing.js'
import { qpuUnrealSolutionsOf } from './solutions.js'
import { qpuOccupancySessionOf } from './session.js'

const ORIGIN = `https://${QPU_HOST}`

/** Unreal intruders. Hexbit page plus occupancy traitors. Clean when none named. */
export const qpuUnrealIntrudersOf = () => {
  const href = new URL('/intruders', `${ORIGIN}/`).href
  const firmware = qpuFirmwareOf()
  const page = qpuPageScanOf()
  const theorems = qpuUnrealTheoremsOf()
  const axioms = qpuUnrealAxiomsOf()
  const standing = qpuUnrealStandingOf()
  const solutions = qpuUnrealSolutionsOf()
  const session = qpuOccupancySessionOf()
  const named: { kind: 'key' | 'file' | 'host'; detail: string }[] = []
  for (const key of theorems.traitors) named.push({ kind: 'key', detail: key })
  for (const file of axioms.traitors) named.push({ kind: 'file', detail: file })
  for (const key of standing.traitors.keys) named.push({ kind: 'key', detail: key })
  for (const file of standing.traitors.files) named.push({ kind: 'file', detail: file })
  for (const key of solutions.traitors) named.push({ kind: 'key', detail: key })
  const wild = session.filter((row) => row.path.includes('*') || row.alias.includes('*'))
  for (const row of wild) named.push({ kind: 'host', detail: row.path })
  const offPage = [...Array(HEXBIT_STATES + 1).keys()].filter((n) => !qpuHexAdmitOf(n))
  const clean = named.length === 0 && page.holds === true && offPage.length === 1 && offPage[0] === HEXBIT_STATES
  const holds =
    clean &&
    firmware.visible === false &&
    qpuSeatOf().seat === 'empty' &&
    theorems.traitors.length === 0 &&
    axioms.traitors.length === 0 &&
    standing.traitors.keys.length === 0 &&
    standing.traitors.files.length === 0 &&
    solutions.traitors.length === 0 &&
    page.admitted === HEXBIT_STATES &&
    new URL(href).hostname === QPU_HOST
  return {
    name: 'QPU' as const,
    product: 'Unreal intruders',
    kind: 'intruders' as const,
    holds,
    seat: qpuSeatOf().seat,
    clean,
    forming: named.length > 0,
    person: false as const,
    fetches: 0 as const,
    when: 'never' as const,
    hardware: 'any' as const,
    binds: false as const,
    firmware,
    streaming: { href },
    page,
    named,
    offPage,
    chip: qpuSeatOf(),
  }
}

export const qpuUnrealIntrudersHolds = (i = qpuUnrealIntrudersOf()): boolean =>
  i.holds === true &&
  i.kind === 'intruders' &&
  i.clean === true &&
  i.forming === false &&
  i.person === false &&
  i.named.length === 0 &&
  i.page.admitted === HEXBIT_STATES &&
  i.page.holds === true &&
  i.fetches === 0 &&
  i.seat === 'empty' &&
  new URL(i.streaming.href).pathname === '/intruders'
