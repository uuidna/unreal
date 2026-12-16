import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  ASSET_SEAL_DIGESTS,
  ASSET_SEAL_STANDARD,
  AssetTamperError,
  ML_DSA_87_PUBLIC_KEY_BYTES,
  assertPreLoadAsset,
  assertTls13AssetUrl,
  assertZeroSecretClientKey,
  inspectGltf2Asset,
  sealAssetManifest,
  verifyAssetManifest,
} from './asset-seal.js'
import { handleQpuFetch } from './edge.js'
import { QPU_COMPATIBILITY_DATE, QPU_COMPATIBILITY_FLAGS } from './firmware.js'
import { QPU_HOST } from './hologram.js'

const ROOT = join(import.meta.dirname, '..')

const sampleGltf = JSON.stringify({
  asset: { version: '2.0', generator: 'uuidna-unreal-test' },
  buffers: [{ byteLength: 16 }],
  images: [],
  meshes: [{ name: 'VectorEquilibrium' }],
  extensionsUsed: ['KHR_materials_pbrSpecularGlossiness'],
})

const sampleBinary = new Uint8Array([0x01, 0x02, 0x04, 0x08, 0x07, 0x05])

test('wrangler.toml aligns compatibility_date with @uuidna/lean and enables webcrypto_modern_algorithms', () => {
  const wrangler = readFileSync(join(ROOT, 'wrangler.toml'), 'utf8')
  assert.equal(QPU_COMPATIBILITY_DATE, '2026-12-01')
  assert.deepEqual([...QPU_COMPATIBILITY_FLAGS], ['webcrypto_modern_algorithms'])
  assert.match(wrangler, new RegExp(`^compatibility_date = "${QPU_COMPATIBILITY_DATE}"$`, 'm'))
  assert.match(wrangler, /^compatibility_flags = \["webcrypto_modern_algorithms"\]$/m)
})

test('glTF 2.0 inspection and SHA-384/512 + ML-DSA-87 manifest sealing validate valid bundles', async () => {
  const gltfInfo = inspectGltf2Asset(sampleGltf)
  assert.equal(gltfInfo.valid, true)
  assert.equal(gltfInfo.version, '2.0')
  assert.equal(gltfInfo.buffers, 1)
  assert.equal(gltfInfo.meshes, 1)
  assert.deepEqual(gltfInfo.extensionsUsed, ['KHR_materials_pbrSpecularGlossiness'])

  assert.equal(inspectGltf2Asset('not-json').valid, false)
  assert.equal(inspectGltf2Asset(JSON.stringify({ asset: { version: '1.0' } })).valid, false)

  const pubHex = 'ab'.repeat(ML_DSA_87_PUBLIC_KEY_BYTES)
  const sigHex = 'cd'.repeat(64)
  const assets = [
    { path: 'scenes/ve.gltf', bytes: sampleGltf },
    { path: 'bin/plugin.wasm', bytes: sampleBinary },
  ]

  const manifest = await sealAssetManifest('0.3.1', assets, {
    sealedAt: '2026-12-16T00:00:00Z',
    mldsa87: { publicKeyHex: pubHex, signatureHex: sigHex },
  })

  assert.equal(manifest.standard, ASSET_SEAL_STANDARD)
  assert.deepEqual([...ASSET_SEAL_DIGESTS], ['SHA-384', 'SHA-512'])
  assert.equal(manifest.entries.length, 2)
  assert.equal(manifest.manifestSha384.length, 96)
  assert.equal(manifest.manifestSha512.length, 128)
  assert.equal(manifest.signature?.algorithm, 'ML-DSA-87')
  assert.equal(manifest.signature?.publicKeyBytes, ML_DSA_87_PUBLIC_KEY_BYTES)

  const ok = await assertPreLoadAsset(manifest, assets)
  assert.equal(ok.intact, true)
  assert.equal(ok.refusesChanged, true)
  assert.equal(ok.checkedEntries, 2)
  assert.deepEqual(ok.failures, [])
})

test('verifyAssetManifest and assertPreLoadAsset refuse modified, missing, or extra assets', async () => {
  const assets = [
    { path: 'scenes/ve.gltf', bytes: sampleGltf },
    { path: 'bin/plugin.wasm', bytes: sampleBinary },
  ]
  const manifest = await sealAssetManifest('0.3.1', assets)

  const tamperedBytes = new Uint8Array(sampleBinary)
  tamperedBytes[0] ^= 0xff
  const modifiedRes = await verifyAssetManifest(manifest, [
    assets[0]!,
    { path: 'bin/plugin.wasm', bytes: tamperedBytes },
  ])
  assert.equal(modifiedRes.intact, false)
  assert.equal(modifiedRes.refusesChanged, true)
  assert.ok(modifiedRes.failures.some((f) => f.path === 'bin/plugin.wasm' && /sha384|sha512/i.test(f.reason)))

  await assert.rejects(
    () =>
      assertPreLoadAsset(manifest, [
        assets[0]!,
        { path: 'bin/plugin.wasm', bytes: tamperedBytes },
      ]),
    (err: unknown) => err instanceof AssetTamperError && err.failures.length > 0,
  )

  const missingRes = await verifyAssetManifest(manifest, [assets[0]!])
  assert.equal(missingRes.intact, false)

  const extraRes = await verifyAssetManifest(manifest, [
    ...assets,
    { path: 'evil/injected.dll', bytes: new Uint8Array([1, 2, 3]) },
  ])
  assert.equal(extraRes.intact, false)
})

test('zero-secret client key guard and TLS 1.3 asset URL validator refuse unsafe inputs', async () => {
  assert.throws(
    () => assertZeroSecretClientKey({ publicKeyHex: '00', privateKeyHex: '11' }),
    /zero-secret violation/,
  )
  assert.throws(
    () => assertZeroSecretClientKey({ pem: '-----BEGIN PRIVATE KEY-----\nabc' }),
    /zero-secret violation/,
  )
  assert.doesNotThrow(() => assertZeroSecretClientKey({ publicKeyHex: 'ab'.repeat(ML_DSA_87_PUBLIC_KEY_BYTES) }))

  await assert.rejects(
    () =>
      sealAssetManifest(
        '0.3.1',
        [{ path: 'scenes/ve.gltf', bytes: sampleGltf }],
        { mldsa87: { publicKeyHex: 'ab'.repeat(32), signatureHex: 'cd'.repeat(32) } },
      ),
    /2592 bytes/,
  )

  assert.equal(assertTls13AssetUrl('https://unreal.uuidna.com/assets/ve.gltf').hostname, 'unreal.uuidna.com')
  assert.throws(() => assertTls13AssetUrl('http://unreal.uuidna.com/assets/ve.gltf'))
  assert.throws(() => assertTls13AssetUrl('file:///tmp/ve.gltf'))
  assert.throws(() => assertTls13AssetUrl('https://*.uuidna.com/ve.gltf'))
})

test('edge handleQpuFetch warns on weak TLS and enforces HTTP 426 when ENFORCE_TLS_13=1', async () => {
  const okReq = new Request(`https://${QPU_HOST}/seat`)
  Object.defineProperty(okReq, 'cf', { value: { tlsVersion: 'TLSv1.3', tlsCipher: 'AEAD-AES256-GCM-SHA384' } })
  assert.equal((await handleQpuFetch(okReq)).status, 200)

  const weakReq = new Request(`https://${QPU_HOST}/seat`)
  Object.defineProperty(weakReq, 'cf', { value: { tlsVersion: 'TLSv1.2', tlsCipher: 'ECDHE-RSA-AES128-GCM-SHA256' } })
  assert.equal((await handleQpuFetch(weakReq)).status, 200)

  const strictRes = await handleQpuFetch(weakReq, { ENFORCE_TLS_13: '1' })
  assert.equal(strictRes.status, 426)
  assert.equal(strictRes.headers.get('upgrade'), 'TLS/1.3')
})
