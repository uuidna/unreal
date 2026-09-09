// hardware — occupancy of every named ISA and hardware point. Inner providers stay empty.
// Named uuidna.com HTTPS only. HTML publishes at hardware.uuidna.com. JSON on this host.
// GET /hologram occupies planes plus ISA × point × host combinations. Chrome must not startsWith('/ha') — /hardware must not steal /hologram.
// This reading is /hardware (alias /capacity). Kind qpu never binds.
import { QPU_BOOT_ARCHES } from './boot.js'
import { HANDLE_BITS, HANDLE_HEXBITS, HEXBIT_BITS, HEXBIT_STATES, QPU_HARDWARE_RUNS, QPU_HOST, QPU_POINTS, VE_FACES, qpuChipOf, qpuFuseHolds, qpuFuseOf, qpuGatewaysHolds, qpuGatewaysOf, qpuHandleMaskHolds, qpuHandleMaskOf, qpuHologramOf, qpuSeatOf, qpuTwoNOf } from './hologram.js'
import { qpuPayloadHolds, qpuPayloadOf, qpuCapacityWavesHolds, qpuCapacityWavesOf } from './firmware.js'
import { qpuProviderOf } from './bindings/index.js'
import { qpuOccupancyExportHolds } from '@uuidna/qpu'

export const HARDWARE_HOST = 'hardware.uuidna.com'
export { QPU_HARDWARE_RUNS } from './hologram.js'

const INNER_HOST = QPU_HARDWARE_RUNS[0]!.host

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
  runs: QPU_HARDWARE_RUNS.map((r) => r.host),
  amplitudes: particle,
  mask: qpuHandleMaskOf(0),
  span,
  holds: true as const,
  fetches: 0 as const,
})

export const qpuUnrealHardwareOf = () => {
  const hologram = qpuHologramOf()
  const gateways = qpuGatewaysOf()
  const payload = qpuPayloadOf()
  const waves = qpuCapacityWavesOf()
  const fuse = qpuFuseOf()
  const hw = qpuProviderOf('hardware')
  const isa = qpuProviderOf('arch')
  const particle = qpuTwoNOf(0)
  const span = qpuTwoNOf(HANDLE_BITS)
  const record = [
    ...QPU_BOOT_ARCHES.map((a) => proveOf(
      { lane: 'isa', name: a.alpine, triple: a.triple, kernel: a.kernel, bits: a.bits },
      particle,
      span,
    )),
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
    qpuCapacityWavesHolds(waves) &&
    qpuFuseHolds(fuse) &&
    hologram.holds === true &&
    hologram.combinations.hardware.cartesian === QPU_BOOT_ARCHES.length * hw.bindings.length * QPU_HARDWARE_RUNS.length &&
    hologram.combinations.hardware.particle === particle &&
    hologram.combinations.hardware.fetches === 0 &&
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
    record.length === QPU_BOOT_ARCHES.length + hw.bindings.length &&
    QPU_BOOT_ARCHES.every((a) => isa.bindings.some((b) => b.kind === a.alpine)) &&
    QPU_BOOT_ARCHES.every((a) => record.some((r) => r.lane === 'isa' && r.name === a.alpine && r.bits === a.bits)) &&
    hw.bindings.every((b) => record.some((r) => r.lane === 'point' && r.name === b.kind && r.binds === false)) &&
    hw.readings().every((r) => r.seat === 'empty' && r.bound === false) &&
    record.every((r) =>
      r.holds === true &&
      r.infinite === true &&
      r.exceeds === false &&
      r.fetches === 0 &&
      QPU_HARDWARE_RUNS.every((run) => r.runs.includes(run.host)),
    ) &&
    qpuOccupancyExportHolds('QPU_HARDWARE_RUNS') &&
    qpuOccupancyExportHolds('qpuUnrealHardwareOf') &&
    qpuOccupancyExportHolds('qpuUnrealHardwareHolds') &&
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
    hologram: hologram.hardware,
    fuse,
    waves,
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
    runs: QPU_HARDWARE_RUNS.map((r) => ({
      host: r.host,
      path: r.path,
      kind: r.kind,
      product: r.product,
      nav: r.nav,
      href: namedHttpsOf(r.host, r.path),
    })),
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
  h.waves.will === true &&
  (h.waves.mounted === true || h.waves.mounted === false) &&
  h.waves.hardware === 'any' &&
  h.waves.kernel.length === 3 &&
  h.waves.waves[0]!.count === QPU_POINTS.length &&
  h.hologram.cartesian === h.record.filter((r) => r.lane === 'isa').length * h.record.filter((r) => r.lane === 'point').length * QPU_HARDWARE_RUNS.length &&
  h.lexical.typography === true &&
  h.lexical.embed === true &&
  h.oldest?.lane === 'isa' &&
  h.oldest.kernel === 'i386' &&
  h.publications.host === HARDWARE_HOST &&
  h.runs.length === QPU_HARDWARE_RUNS.length &&
  h.runs.every((r) => QPU_HARDWARE_RUNS.some((run) => run.host === r.host && run.path === r.path)) &&
  h.record.every((r) => QPU_HARDWARE_RUNS.every((run) => r.runs.includes(run.host))) &&
  h.inner.binds === false &&
  QPU_BOOT_ARCHES.every((a) => h.record.some((r) => r.lane === 'isa' && r.name === a.alpine)) &&
  new URL(h.streaming.href).pathname === '/hardware'
