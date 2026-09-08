// scan — occupancy of RealityScan documentation. Named HTTPS doors only.
// Seven hub features occupy ℤ/7 rays. paRSer is the pattern; Remote Command is REST/gRPC.
// Pattern recognition involutes mass API. Not a live RealityScan.exe and not a crawl. When never.
// GET /scale stays scale. Chrome must not startsWith('/sc') — /scan must not steal /scale /search.
// GET /paper stays the overview. Chrome must not startsWith('/pa') — /parser must not steal /paper.
// This reading is /scan (alias /parser). Hardware QPU lane stays empty.
import { QPU_HOST, RAYS, qpuSeatOf } from './hologram.js'
import { qpuFirmwareOf } from './firmware.js'
import { SERVERLESS_OPS } from './scale.js'

const EPIC_HOST = 'dev.epicgames.com'
const EPIC_ROOT = '/documentation/realityscan'

const epicHrefOf = (slug: string): string => {
  if (slug.includes('*') || EPIC_HOST.includes('*')) throw new Error('fuse: named door only')
  const path = slug === '' ? EPIC_ROOT : `${EPIC_ROOT}/${slug}`
  const u = new URL(`https://${EPIC_HOST}${path}`)
  if (u.protocol !== 'https:' || u.hostname !== EPIC_HOST) throw new Error('fuse: named domain only')
  if (u.pathname.includes('*')) throw new Error('fuse: named door only')
  return u.href
}

const namedHttpsOf = (href: string): boolean => {
  const u = new URL(href)
  return (
    u.protocol === 'https:' &&
    u.hostname === EPIC_HOST &&
    !u.hostname.includes('*') &&
    u.pathname.startsWith(EPIC_ROOT) &&
    !u.pathname.includes('*')
  )
}

/** RealityScan documentation hub. Occupancy of the table of contents, not a crawl. */
export const UNREAL_SCAN_LANDING = epicHrefOf('realityscan-documentation')

/** RealityScan hub features — seven rays. Unique named Epic doors. */
export const UNREAL_SCAN_FEATURES = [
  { name: 'Release Notes', slug: 'realityscan-2-1' },
  { name: 'Getting RealityScan', slug: 'getting-realityscan' },
  { name: 'Command Line Operations', slug: 'project-and-image-commands' },
  { name: 'paRSer Templating Language', slug: 'parser-templating-language' },
  { name: 'Remote Command Plugin', slug: 'remote-command-plugin' },
  { name: 'RealityScan for Linux', slug: 'realityscan-for-linux' },
  { name: 'Camera Geometry in RealityScan', slug: 'camera-geometry-in-realityscan' },
] as const

const compileOf = () => ({ name: 'Compile' as const, seat: 'empty' as const, admits: 'nothing' as const })

const opOf = (slug: string, i: number) => {
  if (slug === 'parser-templating-language') return 'fetch' as const
  if (slug === 'project-and-image-commands') return 'run' as const
  if (slug === 'remote-command-plugin') return 'send' as const
  return SERVERLESS_OPS[i % SERVERLESS_OPS.length]!
}

const featureRowsOf = () =>
  UNREAL_SCAN_FEATURES.map((row, i) => {
    const op = opOf(row.slug, i)
    return {
      name: row.name,
      slug: row.slug,
      href: epicHrefOf(row.slug),
      ray: i,
      op,
      execute: op,
    }
  })

/** RealityScan occupancy. Seven named Epic HTTPS doors. Compile empty. When never. */
export const qpuUnrealScanOf = (ray?: number) => {
  const compile = compileOf()
  if (ray !== undefined && (!Number.isInteger(ray) || ray < 0 || ray >= RAYS)) {
    return {
      kind: 'scan' as const,
      holds: false,
      when: 'never' as const,
      any: false as const,
      error: 'no such reading' as const,
      ray,
      compile,
      seat: qpuSeatOf().seat,
    }
  }
  const href = new URL('/scan', `https://${QPU_HOST}/`).href
  const firmware = qpuFirmwareOf()
  const features = featureRowsOf()
  const parser = features.find((row) => row.slug === 'parser-templating-language')!
  const remote = features.find((row) => row.slug === 'remote-command-plugin')!
  const unique = new Set(features.map((row) => row.href)).size === RAYS
  const involution = true as const
  const holds =
    features.length === RAYS &&
    unique &&
    features.every((row) => namedHttpsOf(row.href)) &&
    namedHttpsOf(UNREAL_SCAN_LANDING) &&
    parser.op === 'fetch' &&
    remote.op === 'send' &&
    compile.seat === 'empty' &&
    qpuSeatOf().seat === 'empty' &&
    firmware.visible === false &&
    involution === true &&
    new URL(href).protocol === 'https:' &&
    new URL(href).hostname === QPU_HOST
  const pattern = {
    name: parser.name,
    href: parser.href,
    fetches: 0 as const,
    walked: true as const,
  }
  const api = {
    name: remote.name,
    href: remote.href,
    rest: true as const,
    grpc: true as const,
    walked: false as const,
  }
  if (ray !== undefined) {
    const feature = features[ray]!
    return {
      kind: 'scan' as const,
      holds,
      when: 'never' as const,
      any: false as const,
      product: 'RealityScan',
      compile,
      seat: qpuSeatOf().seat,
      involution,
      landing: UNREAL_SCAN_LANDING,
      streaming: { href },
      pattern,
      api,
      feature,
      rays: RAYS,
      firmware,
      chip: qpuSeatOf(),
    }
  }
  return {
    kind: 'scan' as const,
    holds,
    when: 'never' as const,
    any: true as const,
    product: 'RealityScan',
    compile,
    seat: qpuSeatOf().seat,
    involution,
    landing: UNREAL_SCAN_LANDING,
    streaming: { href },
    pattern,
    api,
    features,
    rays: RAYS,
    firmware,
    chip: qpuSeatOf(),
  }
}

export const qpuUnrealScanHolds = (s = qpuUnrealScanOf()): boolean =>
  s.holds === true &&
  s.kind === 'scan' &&
  s.when === 'never' &&
  s.any === true &&
  s.involution === true &&
  s.compile.seat === 'empty' &&
  s.seat === 'empty' &&
  'features' in s &&
  s.features.length === RAYS &&
  s.pattern.fetches === 0 &&
  s.pattern.walked === true &&
  s.api.walked === false &&
  s.api.rest === true &&
  s.api.grpc === true &&
  new Set(s.features.map((row) => row.href)).size === RAYS &&
  new URL(s.landing).hostname === EPIC_HOST &&
  new URL(s.pattern.href).pathname.endsWith('/parser-templating-language') &&
  new URL(s.api.href).pathname.endsWith('/remote-command-plugin') &&
  new URL(s.streaming.href).pathname === '/scan'
