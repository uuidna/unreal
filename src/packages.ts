// packages — the supply-chain stamp. Zero runtime deps. Dev pins are exact and allowlisted.
// Workers-safe: no node:fs. The stamp is the constructor; Node tests compare it to package.json.

/** Official toolchain only. A new name is a supply-chain change this constructor must surface. */
export const QPU_DEV_PACKAGES = ['@types/node', 'typescript', 'vitepress', 'wrangler'] as const

export type QpuPkg = {
  name: string
  version: string
  dependencies?: Record<string, string>
  devDependencies?: Record<string, string>
  engines?: { node?: string }
}

/** Exact pins this replica ships. package.json must match. */
export const QPU_PKG_STAMP: QpuPkg = {
  name: '@uuidna/unreal',
  version: '0.3.1',
  dependencies: {},
  devDependencies: {
    '@types/node': '26.2.0',
    typescript: '5.9.3',
    vitepress: '1.6.4',
    wrangler: '4.121.0',
  },
  engines: { node: '>=22' },
}

export const qpuPkgOf = (pkg: QpuPkg = QPU_PKG_STAMP): QpuPkg => pkg

const rangeOf = (spec: string): boolean => /[\^~><*xX ]/.test(spec) || spec.startsWith('github:') || spec.startsWith('git+')

export const qpuPackagesOf = (pkg: QpuPkg = QPU_PKG_STAMP) => {
  const runtime = Object.keys(pkg.dependencies ?? {})
  const dev = pkg.devDependencies ?? {}
  const names = Object.keys(dev)
  const unknown = names.filter((n) => !(QPU_DEV_PACKAGES as readonly string[]).includes(n))
  const missing = QPU_DEV_PACKAGES.filter((n) => !names.includes(n))
  const floating = names.filter((n) => rangeOf(dev[n] ?? ''))
  const exact = names.every((n) => !rangeOf(dev[n] ?? ''))
  const holds =
    runtime.length === 0 &&
    unknown.length === 0 &&
    missing.length === 0 &&
    exact &&
    names.length === QPU_DEV_PACKAGES.length &&
    (pkg.engines?.node?.startsWith('>=') ?? false)
  return {
    runtime: runtime.length,
    runtimeNames: runtime,
    dev: names.length,
    allow: [...QPU_DEV_PACKAGES],
    pins: { ...dev },
    unknown,
    missing,
    floating,
    exact,
    engine: pkg.engines?.node ?? '',
    holds,
  }
}

export const qpuPackagesHolds = (pkg: QpuPkg = QPU_PKG_STAMP): boolean => qpuPackagesOf(pkg).holds
