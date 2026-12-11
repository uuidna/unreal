import './licence.js'
import {
  ADDRESS_BITS, HANDLE_BITS, HANDLE_HEXBITS, QPU_BOOT_ARCHES, QPU_POINTS,
  qpuCombinationsOf, qpuFuseHolds, qpuFuseOf, qpuHologramOf as qpuInnerHologramOf,
  qpuMachineOf as qpuInnerMachineOf, qpuProviderOf, qpuTwoNOf,
} from '@uuidna/lean'
import { QPU_PQC_CENSUS, qpuPqcHolds, qpuPqcOf } from './pqc.js'
export {
  TRINITY, COINS, HEXBIT_BITS, BASE, HEXBIT_STATES, UUID_HEXBITS, HANDLE_HEXBITS, HANDLE_BITS, VE_FACES, ADDRESS_BITS,
  RAYS, TETRA, MERKABA_VERTICES, SEAL_TEN, digitalRoot, throughVoid, QPU_LICENCE,
  DONATE_URL, donateUrl, QPU_POINTS, qpuTwoNOf,
  qpuSeatOf, qpuWidthOf, qpuFastenOf, qpuFastenHolds, qpuFacesOf, qpuEquilibriumOf, qpuEquilibriumHolds, qpuAnimateOf, qpuAnimateHolds, qpuGlagoliticStateOf, qpuGatewaysOf, qpuGatewaysHolds, qpuSuperpositionsOf, qpuTokensOf, applyHologram,
  qpuRosetteOf, qpuMerkabaOf, qpuBalanceOf, qpuChipOf, qpuChipHolds, QPU_HUE_STEP,
  qpuBitDigitsOf, qpuIntegerOfBits, qpuHexbitDigitsOf, qpuIntegerOfHexbits, qpuVersionIntegerOf,
  qpuVersionMaskOf, qpuVersionMaskHolds, qpuCaptainOrdersHolds, qpuHandleMaskOf, qpuHandleMaskHolds, QPU_VERSION_COMMAND, QPU_VERSION_REMINDER, QPU_VERSION_MASK,
  qpuExperienceOf, qpuExperienceHolds, qpuTetrahedraOf, qpuRevisionOf, qpuVortexOf,
  QPU_STAR_PTS, qpuStarStrokeOf, qpuStarStrokeInverseOf, QPU_DOORS, QPU_SHADCN_DOORS, QPU_SHADCN_RAYS,
  qpuCombinationsOf, qpuCombinationsHolds, qpuMorphOf, qpuMorphHolds, qpuFuseOf, qpuFuseHolds, qpuEntropyOf, qpuEntropyHolds,
  QPU_BOOT_ARCHES,
  GLAGOLITIC_BASE, HEXBIT_PAGE, qpuHexOf, qpuGlagoliticOf, qpuGlagoliticLatexOf, qpuHexPageOf, qpuHexAdmitOf, qpuPageFoldOf, qpuPageScanOf, qpuDirectionOf, qpuDirectionHolds,
  type QpuSpin, type QpuAngles, type QpuSuperposition, type QpuVersionInteger, type QpuCombo, type QpuMorphCell,
} from '@uuidna/lean'
export const QPU_HOST = 'unreal.uuidna.com'
export const qpuLicenceHostOf = (): string => QPU_HOST
export const qpuMachineOf = () => ({ ...qpuInnerMachineOf(), host: QPU_HOST })

/** Named occupancy holograms that occupy every hardware point. Kind qpu never binds. */
export const QPU_HARDWARE_RUNS = [
  { host: 'qpu.uuidna.com', path: '/', kind: 'qpu' as const, product: 'QPU', nav: 'QPU' },
  { host: 'os.uuidna.com', path: '/', kind: 'os' as const, product: 'QPU os', nav: 'OS' },
  { host: 'games.uuidna.com', path: '/', kind: 'games' as const, product: 'QPU games', nav: 'Games' },
  { host: 'apps.uuidna.com', path: '/', kind: 'apps' as const, product: 'QPU apps', nav: 'Apps' },
] as const

export const qpuHologramOf = () => {
  const planes = qpuInnerHologramOf()
  const fuse = qpuFuseOf()
  const combinations = qpuCombinationsOf()
  const points = qpuProviderOf('hardware')?.bindings ?? []
  const isa = QPU_BOOT_ARCHES.length
  const hosts = QPU_HARDWARE_RUNS.length
  const particle = qpuTwoNOf(0)
  const cartesian = isa * points.length * hosts
  const hardware = {
    isa: QPU_BOOT_ARCHES.map((a) => a.alpine),
    points: points.map((b) => b.kind),
    runs: QPU_HARDWARE_RUNS.map((r) => r.host),
    particle,
    cartesian,
    fetches: 0 as const,
  }
  const pqc = qpuPqcOf()
  const oldest = QPU_BOOT_ARCHES.find((a) => a.alpine === 'x86')
  const learn = {
    architecture: {
      alpine: oldest?.alpine,
      kernel: oldest?.kernel,
      triple: oldest?.triple,
      bits: oldest?.bits,
      handle: HANDLE_BITS,
      address: ADDRESS_BITS,
      thirtyTwo: QPU_BOOT_ARCHES.filter((a) => a.bits === 32).map((a) => a.alpine),
    },
    crypto: {
      inner: pqc.href,
      binds: false as const,
      when: pqc.when,
      fetches: 0 as const,
      census: pqc.census.map((c) => c.slug),
    },
  }
  const holds =
    planes.octet === HANDLE_HEXBITS &&
    planes.pentagram === QPU_POINTS.length &&
    isa === HANDLE_HEXBITS &&
    hardware.isa.length === planes.octet &&
    hardware.points.length === points.length &&
    hardware.runs.length === hosts &&
    cartesian === isa * points.length * hosts &&
    particle === 1 &&
    fuse.at === 'once' &&
    fuse.fetches === 0 &&
    qpuFuseHolds(fuse) &&
    combinations.holds === true &&
    oldest?.kernel === 'i386' &&
    oldest.bits === HANDLE_BITS &&
    qpuPqcHolds(pqc) &&
    pqc.when === 'never' &&
    pqc.href === 'https://qpu.uuidna.com/pqc' &&
    learn.crypto.census.length === QPU_PQC_CENSUS.length &&
    learn.crypto.census.includes('sha256_grover_margin_is_the_address') &&
    learn.crypto.census.includes('grover_quadratic_bound')
  return {
    ...planes,
    holds,
    fuse,
    combinations: { ...combinations, hardware },
    hardware,
    learn,
  }
}
