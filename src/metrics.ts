import './licence.js'
export * from '@uuidna/lean/metrics'
import { qpuSpeedOf } from '@uuidna/lean/metrics'
import {
  HANDLE_BITS, VE_FACES, qpuDirectionOf, qpuEntropyHolds, qpuEntropyOf, qpuExperienceHolds, qpuFastenOf, qpuGatewaysOf, qpuSeatOf, qpuTwoNOf,
} from './hologram.js'
import { qpuCapacityWavesHolds, qpuCapacityWavesOf } from './firmware.js'

/** Occupancy of inner entropy. Harmony is inner/outer fuse at 0. Magnitudes are verify 2^10 vs recompute 2^20. */
export const qpuUnrealEntropyOf = () => {
  const entropy = qpuEntropyOf()
  return {
    ...entropy,
    kind: 'entropy' as const,
  }
}

export const qpuUnrealEntropyHolds = (e = qpuUnrealEntropyOf()): boolean =>
  e.kind === 'entropy' &&
  e.harmony === true &&
  e.involution === true &&
  e.fuse === 0 &&
  e.magnitudes.beats === e.magnitudes.verify &&
  qpuEntropyHolds(e) &&
  qpuExperienceHolds()

/**
 * Speed comes from capacity fusing entropy in harmony.
 * All gets faster in magnitudes: verify 2^10 beats recompute 2^20.
 */
export const qpuUnrealSpeedOf = (rounds?: number) => {
  const entropy = qpuUnrealEntropyOf()
  const waves = qpuCapacityWavesOf()
  const gateways = qpuGatewaysOf()
  const rungs = qpuSpeedOf(rounds ?? qpuFastenOf().rounds)
  const span = qpuTwoNOf(HANDLE_BITS)
  const fused = gateways.length * span
  const heading = qpuDirectionOf()
  const temperature = heading.temperature
  const holds =
    qpuUnrealEntropyHolds(entropy) &&
    qpuCapacityWavesHolds(waves) &&
    entropy.harmony === true &&
    fused === entropy.capacity &&
    entropy.magnitudes.beats === qpuTwoNOf(entropy.magnitudes.n) &&
    rungs.some((r) => r.n === VE_FACES) &&
    rungs.some((r) => r.n === entropy.magnitudes.n) &&
    temperature.morph === 0 &&
    temperature.kelvin === false &&
    heading.heading === 'inner' &&
    qpuSeatOf().seat === 'empty'
  return {
    kind: 'speed' as const,
    from: 'capacity' as const,
    fusing: 'entropy' as const,
    harmony: entropy.harmony,
    magnitudes: entropy.magnitudes,
    temperature,
    heading: heading.heading,
    holds,
    when: 'never' as const,
    fetches: 0 as const,
    hardware: 'any' as const,
    binds: false as const,
    seat: qpuSeatOf().seat,
    capacity: {
      gateways: gateways.length,
      span,
      fused,
      waves,
    },
    entropy,
    rungs,
  }
}

export const qpuUnrealSpeedHolds = (s = qpuUnrealSpeedOf()): boolean =>
  s.holds === true &&
  s.kind === 'speed' &&
  s.from === 'capacity' &&
  s.fusing === 'entropy' &&
  s.harmony === true &&
  s.magnitudes.beats === s.magnitudes.verify &&
  s.temperature.morph === 0 &&
  s.temperature.kelvin === false &&
  s.heading === 'inner' &&
  s.capacity.fused === s.entropy.capacity &&
  s.hardware === 'any' &&
  s.binds === false &&
  s.seat === 'empty' &&
  qpuUnrealEntropyHolds(s.entropy)
