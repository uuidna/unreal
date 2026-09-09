import { defineLoader } from 'vitepress'
import { qpuUnrealFindOf } from '../../src/seed.ts'
import { qpuSearchOf, type ChromeSearch, type ChromeSearchFilter } from '../../src/chrome.ts'

export type HologramData = ReturnType<typeof qpuUnrealFindOf>

declare const data: HologramData
export { data }

/** payload.find — VitePress defineLoader occupies one occupancy seed. */
export function loadHologramOf() {
  return qpuUnrealFindOf()
}

export const searchOf = (q: string, filter: ChromeSearchFilter = {}): ChromeSearch =>
  qpuSearchOf(q, filter)

export default defineLoader({
  watch: [
    '../../src/seed.ts',
    '../../src/hologram.ts', '../../src/chrome.ts', '../../src/firmware.ts',
    '../../src/engine.ts', '../../src/scan.ts', '../../src/trading.ts', '../../src/hardware.ts',
    '../../src/theorems.ts', '../../src/cern.ts', '../../src/axioms.ts', '../../src/standing.ts', '../../src/solutions.ts', '../../src/models.ts', '../../src/metrics.ts', '../../src/codec.ts', '../../src/intruders.ts',
    '../../src/experience.ts', '../../src/live.ts', '../../src/events.ts', '../../src/boot.ts', '../../src/translator.ts', '../../src/widgets.ts',
  ],
  load: loadHologramOf,
})
