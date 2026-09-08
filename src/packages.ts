// packages — occupancy stamp. Runtime: inner QPU plus Lean keys. Auditor lives on QPU.
import './licence.js'
import { qpuPackagesHolds as packagesHolds, qpuPackagesOf as packagesOf, qpuPkgStampOf } from '@uuidna/qpu'

export { QPU_DEV_PACKAGES, qpuPkgOf, type QpuPkg } from '@uuidna/qpu'

export const QPU_RUNTIME_PACKAGES = ['@uuidna/qpu', '@uuidna/lean'] as const

export const QPU_PKG_STAMP = qpuPkgStampOf('@uuidna/unreal', '0.3.1', {
  '@uuidna/qpu': 'file:../qpu',
  '@uuidna/lean': 'file:../lean',
})

export const qpuPackagesOf = (pkg = QPU_PKG_STAMP) => packagesOf(pkg, QPU_RUNTIME_PACKAGES)

export const qpuPackagesHolds = (pkg = QPU_PKG_STAMP): boolean => packagesHolds(pkg, QPU_RUNTIME_PACKAGES)
