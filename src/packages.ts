// packages — occupancy stamp. Runtime: Lean, which reads the inner QPU's door. Nothing in src imports @uuidna/qpu.
import './licence.js'
import { qpuPackagesHolds as packagesHolds, qpuPackagesOf as packagesOf, qpuPkgStampOf } from '@uuidna/lean'

export { QPU_DEV_PACKAGES, qpuPkgOf, type QpuPkg } from '@uuidna/lean'

export const QPU_RUNTIME_PACKAGES = ['@uuidna/lean'] as const

export const QPU_PKG_STAMP = qpuPkgStampOf('@uuidna/unreal', '0.3.1', {
  '@uuidna/lean': 'file:../lean',
})

export const qpuPackagesOf = (pkg = QPU_PKG_STAMP) => packagesOf(pkg, QPU_RUNTIME_PACKAGES)

export const qpuPackagesHolds = (pkg = QPU_PKG_STAMP): boolean => packagesHolds(pkg, QPU_RUNTIME_PACKAGES)
