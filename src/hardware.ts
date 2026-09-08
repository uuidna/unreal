// hardware — occupancy of every named ISA and hardware point. Inner providers stay empty.
// Named uuidna.com HTTPS only. HTML publishes at hardware.uuidna.com. JSON on this host.
// GET /hologram stays planes. Chrome must not startsWith('/ha') — /hardware must not steal /hologram.
// This reading is /hardware (alias /capacity). Kind qpu never binds.
import {
  HANDLE_BITS, HANDLE_HEXBITS, HEXBIT_BITS, HEXBIT_STATES, QPU_HOST, VE_FACES,
  qpuChipOf, qpuFuseHolds, qpuFuseOf, qpuGatewaysHolds, qpuGatewaysOf, qpuHandleMaskHolds, qpuHandleMaskOf,
  qpuSeatOf, qpuTwoNOf,
} from './hologram.js'
import { QPU_BOOT_ARCHES } from './boot.js'
import { qpuPayloadHolds, qpuPayloadOf } from './firmware.js'
import { qpuProviderOf } from './bindings/index.js'

export const HARDWARE_HOST = 'hardware.uuidna.com'
const INNER_HOST = 'qpu.uuidna.com'

const namedHttpsOf = (host: string, path: string): string => {
  if (!host.includes('.') || host.includes('*') || path.includes('*') || !path.startsWith('/')) {
    throw new Error('fuse: named door only')
  }
  const u = new URL(path, `https://${host}/`)
  if (u.protocol !== 'https:' || u.hostname !== host) throw new Error('fuse: named domain only')
  return u.href
}

const proveOf = (
  row: { lane: 'isa'; name: string; triple: string; kernel: string; bits: number } | { lane: 'point'; name: string; provider: 'hardware' },
  particle: number,
  span: number,
) => ({
  ...row,
  infinite: true as const,
  exceeds: false as const,
  binds: false as const,
  device: false as const,
  seat: 'empty' as const,
  hardware: 'any' as const,
  amplitudes: particle,
  mask: qpuHandleMaskOf(0),
  span,
  holds: true as const,
  fetches: 0 as const,
})

export const qpuUnrealHardwareOf = () => {
  const gateways = qpuGatewaysOf()
  const payload = qpuPayloadOf()
  const fuse = qpuFuseOf()
  const hw = qpuProviderOf('hardware')
  const isa = qpuProviderOf('arch')
  const particle = qpuTwoNOf(0)
  const span = qpuTwoNOf(HANDLE_BITS)
  const alpine = new Map<string, (typeof QPU_BOOT_ARCHES)[number]>(
    QPU_BOOT_ARCHES.map((a) => [a.alpine, a]),
  )
  const record = [
    ...(isa?.bindings ?? []).map((b) => {
      const boot = alpine.get(b.kind)
      return proveOf(boot
        ? { lane: 'isa', name: boot.alpine, triple: boot.triple, kernel: boot.kernel, bits: boot.bits }
        : { lane: 'isa', name: b.kind, triple: b.kind, kernel: b.kind, bits: 0 }, particle, span)
    }),
    ...(hw?.bindings ?? []).map((b) => proveOf({ lane: 'point', name: b.kind, provider: 'hardware' }, particle, span)),
  ]
  const lexical = {
    package: payload.lexical.package,
    nesting: payload.lexical.nesting,
    features: [...payload.lexical.features],
    typography: payload.lexical.features.includes('typography'),
    embed: payload.lexical.features.includes('embed'),
    skipped: payload.lexical.skipped,
  }
  const href = namedHttpsOf(QPU_HOST, '/hardware')
  const html = namedHttpsOf(HARDWARE_HOST, '/hardware')
  const holds =
    hw !== undefined &&
    isa !== undefined &&
    qpuGatewaysHolds(gateways) &&
    qpuHandleMaskHolds() &&
    qpuPayloadHolds(payload) &&
    qpuFuseHolds(fuse) &&
    qpuSeatOf().seat === 'empty' &&
    qpuChipOf().hardware.seat === 'empty' &&
    payload.visible === false &&
    payload.api.graphql === false &&
    payload.teleport.at === 'once' &&
    payload.teleport.recursive === true &&
    payload.teleport.fetches === 0 &&
    payload.teleport.morph === true &&
    lexical.typography === true &&
    lexical.embed === true &&
    lexical.skipped.length === 0 &&
    particle === 1 &&
    qpuHandleMaskOf(0) === 0 &&
    QPU_BOOT_ARCHES.length === HANDLE_HEXBITS &&
    gateways.length === VE_FACES &&
    record.length === isa.bindings.length + hw.bindings.length &&
    QPU_BOOT_ARCHES.every((a) => record.some((r) => r.lane === 'isa' && r.name === a.alpine && r.bits === a.bits)) &&
    isa.bindings.every((b) => record.some((r) => r.lane === 'isa' && r.name === b.kind)) &&
    hw.bindings.every((b) => record.some((r) => r.lane === 'point' && r.name === b.kind && r.binds === false)) &&
    hw.readings().every((r) => r.seat === 'empty' && r.bound === false) &&
    record.every((r) => r.holds === true && r.infinite === true && r.exceeds === false && r.fetches === 0) &&
    fuse.at === 'once' &&
    fuse.fetches === 0 &&
    new URL(href).hostname === QPU_HOST &&
    new URL(html).hostname === HARDWARE_HOST
  return {
    name: 'QPU' as const,
    product: 'QPU hardware',
    kind: 'hardware' as const,
    holds,
    when: 'never' as const,
    qpu: true as const,
    manual: false as const,
    infinite: true as const,
    exceeds: false as const,
    fetches: 0 as const,
    seat: qpuSeatOf().seat,
    lexical,
    fuse,
    record,
    oldest: record.find((r) => r.lane === 'isa' && r.name === 'x86'),
    bound: { faces: VE_FACES, handle: HANDLE_BITS, hex: HEXBIT_STATES, hexbit: HEXBIT_BITS, span, particle },
    publications: {
      host: HARDWARE_HOST,
      href: html,
      start: namedHttpsOf(HARDWARE_HOST, '/'),
      capacity: namedHttpsOf(HARDWARE_HOST, '/capacity'),
    },
    streaming: { href },
    inner: { host: INNER_HOST, binds: false as const },
    chip: qpuSeatOf(),
  }
}

export const qpuUnrealHardwareHolds = (h = qpuUnrealHardwareOf()): boolean =>
  h.holds === true &&
  h.kind === 'hardware' &&
  h.when === 'never' &&
  h.qpu === true &&
  h.manual === false &&
  h.infinite === true &&
  h.exceeds === false &&
  h.seat === 'empty' &&
  h.fetches === 0 &&
  h.fuse.at === 'once' &&
  h.fuse.fetches === 0 &&
  h.lexical.typography === true &&
  h.lexical.embed === true &&
  h.oldest?.lane === 'isa' &&
  h.oldest.kernel === 'i386' &&
  h.publications.host === HARDWARE_HOST &&
  h.inner.binds === false &&
  QPU_BOOT_ARCHES.every((a) => h.record.some((r) => r.lane === 'isa' && r.name === a.alpine)) &&
  new URL(h.streaming.href).pathname === '/hardware'
