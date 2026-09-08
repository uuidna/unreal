import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as lib from './index.js'

/** Public Holds on the @uuidna/unreal package door. Called with no args — each constructor supplies its default. */
const HOLDS = [
  'qpuChipHolds',
  'qpuExperienceHolds',
  'qpuOgHolds',
  'qpuFractalHolds',
  'qpuCompareHolds',
  'qpuPackagesHolds',
  'qpuUnrealEngineHolds',
  'qpuLiveHolds',
  'qpuUnrealAcademyHolds',
  'qpuUnrealMillenniumHolds',
  'qpuUnrealPoemsHolds',
  'qpuUnrealAppsHolds',
  'qpuUnrealBindingsHolds',
  'qpuUnrealReleasesHolds',
  'qpuUnrealTheoremsHolds',
  'qpuUnrealAxiomsHolds',
  'qpuUnrealWorldsHolds',
  'qpuUnrealMusicHolds',
  'qpuUnrealArtHolds',
  'qpuUnrealLiteratureHolds',
  'qpuUnrealMathHolds',
  'qpuUnrealSpeechHolds',
  'qpuUnrealTranslatorHolds',
  'qpuUnrealHumanHolds',
  'qpuUnrealDesignHolds',
  'qpuUnrealQualityHolds',
  'qpuUnrealBattleHolds',
  'qpuUnrealStrategiesHolds',
  'qpuUnrealDocsHolds',
  'qpuUnrealAuditHolds',
  'qpuUnrealMessageHolds',
  'qpuUnrealGraphHolds',
  'qpuUnrealCardHolds',
  'qpuUnrealAnimationHolds',
  'qpuUnrealLocalesHolds',
  'qpuUnrealLibraryHolds',
  'qpuUnrealCollectionsHolds',
  'qpuUnrealRolesHolds',
  'qpuUnrealIconsHolds',
  'qpuUnrealSymbolsHolds',
  'qpuUnrealGamesHolds',
  'qpuUnrealHeartHolds',
  'qpuUnrealFontsHolds',
  'qpuUnrealSquadHolds',
  'qpuUnrealCdnHolds',
  'qpuUnrealAuthHolds',
  'qpuUnrealChatHolds',
  'qpuUnrealMailHolds',
  'qpuUnrealImagineHolds',
  'qpuUnrealSpeedHolds',
  'qpuUnrealLedgerHolds',
  'qpuUnrealKernelHolds',
  'qpuUnrealNextHolds',
  'qpuUnrealRadioHolds',
  'qpuUnrealCalcHolds',
  'qpuUnrealInvolutionHolds',
  'qpuUnrealIHolds',
  'qpuUnrealOsHolds',
] as const

test('Unreal package names the worker, empty seat, and VitePress firmware', () => {
  assert.equal(lib.QPU_VERSION, lib.QPU_PKG_STAMP.version)
  assert.equal(lib.VE_FACES, 14)
  assert.equal(lib.qpuSeatOf().seat, 'empty')
  assert.equal(lib.qpuFirmwareOf().name, 'vitepress')
  assert.equal(lib.qpuFirmwareOf().visible, false)
  assert.equal(lib.qpuUnrealEngineOf().product, 'Unreal QPU Engine')
  const pkg = lib.qpuPackagesOf()
  assert.equal(pkg.runtime, 0)
  assert.equal(pkg.holds, true)
  const proofs = lib.qpuProofsOf()
  assert.equal(proofs.concept.seat, 'empty')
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
  const engine = await lib.handleQpuFetch(new Request(`https://${lib.QPU_HOST}/unreal`))
  assert.equal(engine.status, 200)
  const body = await engine.json() as { holds: boolean; firmware: { name: string; visible: boolean } }
  assert.equal(body.holds, true)
  assert.equal(body.firmware.name, 'vitepress')
  assert.equal(body.firmware.visible, false)
  const disc = lib.qpuDiscoveryOf(`https://${lib.QPU_HOST}`)
  assert.equal(disc.host, lib.QPU_HOST)
  assert.ok(disc.mcp.endsWith('/mcp'))
})
