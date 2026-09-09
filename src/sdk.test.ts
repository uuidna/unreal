import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as lib from './index.js'

/** Public Holds on the @uuidna/unreal package door. Called with no args — each constructor supplies its default. */
const HOLDS = [
  'qpuChipHolds',
  'qpuFastenHolds',
  'qpuExperienceHolds',
  'qpuVersionMaskHolds',
  'qpuCaptainOrdersHolds',
  'qpuOgHolds',
  'qpuFractalHolds',
  'qpuCompareHolds',
  'qpuEntropyHolds',
  'qpuPackagesHolds',
  'qpuLiveHolds',
  'qpuUnrealLiveHolds',
  'qpuUnrealExperienceHolds',
  'qpuEventsHolds',
  'qpuSearchHolds',
  'qpuStandingHolds',
  'qpuFirmwareHolds',
  'qpuConfigHolds',
  'qpuPayloadHolds',
  'qpuUnrealTranslatorHolds',
  'qpuUnrealEngineHolds',
  'qpuUnrealWorldsHolds',
  'qpuUnrealBinariesHolds',
  'qpuUnrealEngineLoadHolds',
  'qpuUnrealScanHolds',
  'qpuUnrealTradingHolds',
  'qpuUnrealHardwareHolds',
  'qpuUnrealEntropyHolds',
  'qpuUnrealSpeedHolds',
  'qpuUnrealPluginHolds',
  'qpuUnrealFindHolds',
  'qpuUnrealScriptsHolds',
  'qpuUnrealEventsHolds',
  'qpuUnrealBootHolds',
  'qpuUnrealStandingHolds',
  'qpuUnrealTheoremsHolds',
  'qpuUnrealCernHolds',
  'qpuUnrealAxiomsHolds',
  'qpuUnrealSolutionsHolds',
  'qpuUnrealModelsHolds',
  'qpuUnrealCodecHolds',
  'qpuUnrealIntrudersHolds',
  'qpuOccupancySessionHolds',
  'qpuCombinationsHolds',
  'qpuMorphHolds',
  'qpuFuseHolds',
  'qpuSolidsHolds',
  'qpuHandleMaskHolds',
  'qpuGatewaysHolds',
  'qpuEquilibriumHolds',
  'qpuAnimateHolds',
  'qpuWidgetsHolds',
  'qpuUuidStreamHolds',
] as const

test('Unreal package names the worker, empty seat, and VitePress firmware', () => {
  assert.equal(lib.QPU_VERSION, lib.QPU_PKG_STAMP.version)
  assert.equal(lib.VE_FACES, 14)
  assert.equal(lib.qpuSeatOf().seat, 'empty')
  assert.equal(lib.qpuFirmwareOf().name, 'vitepress')
  assert.equal(lib.qpuFirmwareOf().visible, false)
  assert.equal(lib.HEXBIT_BITS, 4)
  const pkg = lib.qpuPackagesOf()
  assert.equal(pkg.runtime, 2)
  assert.deepEqual(new Set(pkg.runtimeNames), new Set(['@uuidna/qpu', '@uuidna/lean']))
  assert.equal(pkg.holds, true)
  const proofs = lib.qpuProofsOf()
  assert.equal(proofs.concept.seat, 'empty')
  assert.equal(proofs.concept.pqc, true)
  assert.equal(proofs.concept.quantum, true)
  assert.equal(proofs.concept.pure, true)
  assert.equal(proofs.concept.agnostic, true)
  assert.equal(proofs.concept.live, true)
  assert.equal(proofs.concept.working, true)
  assert.equal(proofs.concept.possibilities, lib.qpuTwoNOf(lib.VE_FACES))
  assert.equal(proofs.concept.when, 'never')
  assert.equal(proofs.complete, true)
})

test('every Holds on the package door returns true', () => {
  const names = Object.keys(lib).filter((k) => k.endsWith('Holds'))
  assert.deepEqual(names.sort(), [...HOLDS].sort())
  for (const name of HOLDS) {
    const fn = lib[name] as () => boolean
    assert.equal(typeof fn, 'function', name)
    assert.equal(fn(), true, name)
  }
})

test('package handleQpuFetch serves JSON readings a consumer would import', async () => {
  const seat = await lib.handleQpuFetch(new Request(`https://${lib.QPU_HOST}/seat`))
  assert.equal(seat.status, 200)
  assert.equal((await seat.json() as { seat: string }).seat, 'empty')
  const disc = lib.qpuDiscoveryOf(`https://${lib.QPU_HOST}`)
  assert.equal(disc.host, lib.QPU_HOST)
  assert.ok(disc.mcp.endsWith('/mcp'))
})
