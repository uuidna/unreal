import { qpuLicenceApplyOf, qpuLicenceCertificateOf } from '@uuidna/qpu'

qpuLicenceApplyOf(qpuLicenceCertificateOf({
  subject: 'unreal.uuidna.com',
  engine: 'unreal',
}))
