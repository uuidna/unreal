// asset-seal — NSA PP-26-4956 / CNSA 2.0 (Actions 4 & 5) glTF 2.0 & engine asset sealing,
// zero-secret client verification, HTTPS/TLS 1.3 transport validation, and fail-closed tamper gate.
// Workers-safe: uses Web Crypto API only, zero Node builtins, zero extra dependencies.

export const ML_DSA_87_PUBLIC_KEY_BYTES = 2592
export const ASSET_SEAL_DIGESTS = ['SHA-384', 'SHA-512'] as const
export const ASSET_SEAL_STANDARD = 'NSA PP-26-4956 / CNSA 2.0'

export interface AssetInput {
  path: string
  bytes: Uint8Array | string
  contentType?: string
}

export interface Gltf2Inspection {
  valid: boolean
  version: string | null
  buffers: number
  images: number
  meshes: number
  extensionsUsed: string[]
  reason?: string
}

export interface SealedAssetEntry {
  path: string
  byteLength: number
  contentType: string
  sha384: string
  sha512: string
  gltf?: Gltf2Inspection
}

export interface AssetManifestSignature {
  algorithm: 'ML-DSA-87'
  publicKeyBytes: number
  publicKeyHex: string
  signatureHex: string
}

export interface SealedAssetManifest {
  standard: typeof ASSET_SEAL_STANDARD
  release: string
  sealedAt: string
  entries: SealedAssetEntry[]
  manifestSha384: string
  manifestSha512: string
  signature?: AssetManifestSignature
}

export interface AssetVerificationResult {
  intact: boolean
  refusesChanged: true
  checkedEntries: number
  failures: { path: string; reason: string }[]
  manifestSha384Matches: boolean
  manifestSha512Matches: boolean
}

export class AssetTamperError extends Error {
  readonly failures: { path: string; reason: string }[]

  constructor(message: string, failures: { path: string; reason: string }[]) {
    super(message)
    this.name = 'AssetTamperError'
    this.failures = failures
  }
}

const encoder = new TextEncoder()
const decoder = new TextDecoder('utf-8', { fatal: true })
const HEX_STRING = /^[0-9a-f]+$/i
const FORBIDDEN_SECRET_KEYS = new Set(['privateKey', 'secretKey', 'privateKeyHex', 'seed', 'pem'])

const toBytes = (input: Uint8Array | string): Uint8Array =>
  typeof input === 'string' ? encoder.encode(input) : input

const toHex = (buf: ArrayBuffer): string =>
  Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('')

const digestHex = async (alg: 'SHA-384' | 'SHA-512', bytes: Uint8Array): Promise<string> => {
  const copy = new Uint8Array(bytes.byteLength)
  copy.set(bytes)
  return toHex(await crypto.subtle.digest(alg, copy))
}

/** Validates glTF 2.0 JSON structure (`asset.version >= 2.x` and array sections). */
export function inspectGltf2Asset(input: Uint8Array | string): Gltf2Inspection {
  let raw: string
  try {
    raw = typeof input === 'string' ? input : decoder.decode(input)
  } catch {
    return { valid: false, version: null, buffers: 0, images: 0, meshes: 0, extensionsUsed: [], reason: 'non-UTF-8 glTF payload' }
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return { valid: false, version: null, buffers: 0, images: 0, meshes: 0, extensionsUsed: [], reason: 'invalid glTF JSON' }
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { valid: false, version: null, buffers: 0, images: 0, meshes: 0, extensionsUsed: [], reason: 'glTF root must be an object' }
  }

  const doc = parsed as {
    asset?: { version?: unknown }
    buffers?: unknown
    images?: unknown
    meshes?: unknown
    extensionsUsed?: unknown
  }
  const version = typeof doc.asset?.version === 'string' ? doc.asset.version.trim() : null
  if (!version || !version.startsWith('2.')) {
    return {
      valid: false,
      version,
      buffers: 0,
      images: 0,
      meshes: 0,
      extensionsUsed: [],
      reason: `glTF asset.version must be 2.x (got ${String(version)})`,
    }
  }

  const countArray = (v: unknown): number => (Array.isArray(v) ? v.length : 0)
  const extensionsUsed = Array.isArray(doc.extensionsUsed)
    ? doc.extensionsUsed.filter((x): x is string => typeof x === 'string')
    : []

  return {
    valid: true,
    version,
    buffers: countArray(doc.buffers),
    images: countArray(doc.images),
    meshes: countArray(doc.meshes),
    extensionsUsed,
  }
}

/** Refuses any client verification object containing private/signing secret key fields or PEM blocks. */
export function assertZeroSecretClientKey(candidate: Record<string, unknown>): void {
  const walk = (value: unknown, path: string): void => {
    if (typeof value === 'string') {
      if (/BEGIN [A-Z ]*PRIVATE KEY/.test(value)) {
        throw new Error(`zero-secret violation at ${path}: private key material is prohibited on clients`)
      }
      return
    }
    if (!value || typeof value !== 'object') return
    if (Array.isArray(value)) {
      for (let i = 0; i < value.length; i++) walk(value[i], `${path}[${i}]`)
      return
    }
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (FORBIDDEN_SECRET_KEYS.has(k) && v !== undefined && v !== null) {
        throw new Error(`zero-secret violation at ${path}.${k}: private signing material is prohibited on clients`)
      }
      walk(v, `${path}.${k}`)
    }
  }
  walk(candidate, 'client')
}

/** Enforces HTTPS remote asset / MCP URLs without wildcards (paired with edge TLS 1.3 enforcement). */
export function assertTls13AssetUrl(rawUrl: string): URL {
  let u: URL
  try {
    u = new URL(rawUrl)
  } catch {
    throw new Error(`invalid asset URL: ${rawUrl}`)
  }
  if (u.protocol !== 'https:' || !u.hostname || u.hostname.includes('*') || u.pathname.includes('*')) {
    throw new Error(`TLS 1.3 asset fetch requires a concrete https:// URL (got ${rawUrl})`)
  }
  return u
}

const isGltfJson = (path: string, contentType: string): boolean =>
  path.toLowerCase().endsWith('.gltf') || contentType === 'model/gltf+json'

const canonicalEntriesText = (entries: readonly SealedAssetEntry[]): string =>
  JSON.stringify(
    entries.map((e) => ({
      path: e.path,
      byteLength: e.byteLength,
      contentType: e.contentType,
      sha384: e.sha384,
      sha512: e.sha512,
    })),
  )

/** Seals glTF 2.0 and binary engine assets with SHA-384 + SHA-512 digests and optional external ML-DSA-87 signature metadata. */
export async function sealAssetManifest(
  release: string,
  assets: readonly AssetInput[],
  options?: { sealedAt?: string; mldsa87?: { publicKeyHex: string; signatureHex: string } },
): Promise<SealedAssetManifest> {
  if (!release.trim()) throw new Error('sealAssetManifest: release is required')
  if (assets.length === 0) throw new Error('sealAssetManifest: at least one asset is required')

  const sorted = [...assets].sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0))
  const seen = new Set<string>()
  const entries: SealedAssetEntry[] = []

  for (const item of sorted) {
    const path = item.path.trim()
    if (!path || seen.has(path)) {
      throw new Error(`sealAssetManifest: invalid or duplicate asset path "${item.path}"`)
    }
    seen.add(path)
    const raw = toBytes(item.bytes)
    const contentType = item.contentType ?? (path.toLowerCase().endsWith('.gltf') ? 'model/gltf+json' : 'application/octet-stream')
    const [sha384, sha512] = await Promise.all([digestHex('SHA-384', raw), digestHex('SHA-512', raw)])
    const gltf = isGltfJson(path, contentType) ? inspectGltf2Asset(raw) : undefined
    if (gltf && !gltf.valid) {
      throw new Error(`sealAssetManifest: invalid glTF 2.0 asset at "${path}": ${gltf.reason ?? 'unknown error'}`)
    }
    entries.push({
      path,
      byteLength: raw.byteLength,
      contentType,
      sha384,
      sha512,
      ...(gltf ? { gltf } : {}),
    })
  }

  const canonicalBytes = encoder.encode(canonicalEntriesText(entries))
  const [manifestSha384, manifestSha512] = await Promise.all([
    digestHex('SHA-384', canonicalBytes),
    digestHex('SHA-512', canonicalBytes),
  ])
  const sealedAt = options?.sealedAt ?? new Date().toISOString()

  if (options?.mldsa87) {
    assertZeroSecretClientKey(options.mldsa87 as unknown as Record<string, unknown>)
    const pub = options.mldsa87.publicKeyHex.replace(/^0x/i, '').trim()
    const sig = options.mldsa87.signatureHex.replace(/^0x/i, '').trim()
    if (!HEX_STRING.test(pub) || pub.length !== ML_DSA_87_PUBLIC_KEY_BYTES * 2) {
      throw new Error(`ML-DSA-87 publicKeyHex must be ${ML_DSA_87_PUBLIC_KEY_BYTES} bytes (${ML_DSA_87_PUBLIC_KEY_BYTES * 2} hex chars)`)
    }
    if (!sig || !HEX_STRING.test(sig) || sig.length % 2 !== 0) {
      throw new Error('ML-DSA-87 signatureHex must be a non-empty valid hex string')
    }
    return {
      standard: ASSET_SEAL_STANDARD,
      release,
      sealedAt,
      entries,
      manifestSha384,
      manifestSha512,
      signature: {
        algorithm: 'ML-DSA-87',
        publicKeyBytes: ML_DSA_87_PUBLIC_KEY_BYTES,
        publicKeyHex: pub.toLowerCase(),
        signatureHex: sig.toLowerCase(),
      },
    }
  }

  return {
    standard: ASSET_SEAL_STANDARD,
    release,
    sealedAt,
    entries,
    manifestSha384,
    manifestSha512,
  }
}

/** Verifies a bundle of assets against a sealed manifest, detecting modified, missing, or unsealed assets. */
export async function verifyAssetManifest(
  manifest: SealedAssetManifest,
  assets: readonly AssetInput[],
): Promise<AssetVerificationResult> {
  const failures: { path: string; reason: string }[] = []

  try {
    assertZeroSecretClientKey(manifest as unknown as Record<string, unknown>)
  } catch (err) {
    failures.push({ path: '<manifest>', reason: err instanceof Error ? err.message : String(err) })
  }

  const canonicalBytes = encoder.encode(canonicalEntriesText(manifest.entries))
  const [expected384, expected512] = await Promise.all([
    digestHex('SHA-384', canonicalBytes),
    digestHex('SHA-512', canonicalBytes),
  ])
  const manifestSha384Matches = expected384 === manifest.manifestSha384
  const manifestSha512Matches = expected512 === manifest.manifestSha512
  if (!manifestSha384Matches) failures.push({ path: '<manifest>', reason: 'manifestSha384 mismatch' })
  if (!manifestSha512Matches) failures.push({ path: '<manifest>', reason: 'manifestSha512 mismatch' })

  if (manifest.signature) {
    const s = manifest.signature
    if (
      s.algorithm !== 'ML-DSA-87' ||
      s.publicKeyBytes !== ML_DSA_87_PUBLIC_KEY_BYTES ||
      !HEX_STRING.test(s.publicKeyHex) ||
      s.publicKeyHex.length !== ML_DSA_87_PUBLIC_KEY_BYTES * 2 ||
      !s.signatureHex ||
      !HEX_STRING.test(s.signatureHex) ||
      s.signatureHex.length % 2 !== 0
    ) {
      failures.push({ path: '<signature>', reason: 'invalid ML-DSA-87 signature envelope metadata' })
    }
  }

  const byPath = new Map<string, AssetInput>()
  for (const item of assets) byPath.set(item.path.trim(), item)

  for (const entry of manifest.entries) {
    const actual = byPath.get(entry.path)
    if (!actual) {
      failures.push({ path: entry.path, reason: 'missing asset required by manifest' })
      continue
    }
    const raw = toBytes(actual.bytes)
    if (raw.byteLength !== entry.byteLength) {
      failures.push({ path: entry.path, reason: `byteLength mismatch (expected ${entry.byteLength}, got ${raw.byteLength})` })
      continue
    }
    const [actual384, actual512] = await Promise.all([digestHex('SHA-384', raw), digestHex('SHA-512', raw)])
    if (actual384 !== entry.sha384) failures.push({ path: entry.path, reason: 'sha384 mismatch' })
    if (actual512 !== entry.sha512) failures.push({ path: entry.path, reason: 'sha512 mismatch' })
  }

  const expectedPaths = new Set(manifest.entries.map((e) => e.path))
  for (const actual of assets) {
    const p = actual.path.trim()
    if (!expectedPaths.has(p)) {
      failures.push({ path: p, reason: 'unsealed extra asset present in bundle' })
    }
  }

  return {
    intact: failures.length === 0,
    refusesChanged: true,
    checkedEntries: manifest.entries.length,
    failures,
    manifestSha384Matches,
    manifestSha512Matches,
  }
}

/** Fail-closed pre-load runtime gate throwing AssetTamperError if any asset or manifest check fails. */
export async function assertPreLoadAsset(
  manifest: SealedAssetManifest,
  assets: readonly AssetInput[],
): Promise<AssetVerificationResult> {
  const result = await verifyAssetManifest(manifest, assets)
  if (!result.intact) {
    throw new AssetTamperError(
      `Pre-load tamper gate refused asset bundle (${result.failures.length} failure(s))`,
      result.failures,
    )
  }
  return result
}
