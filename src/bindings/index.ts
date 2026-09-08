// bindings — QPU is always fused with an auto-recognized environment.
// One folder per provider. Copy kinds.ts + providerOf. Chip named QPU never binds.
import { cloudflare } from './cloudflare/index.js'
import { google } from './google/index.js'
import { aws } from './aws/index.js'
import { azure } from './azure/index.js'
import { ibm } from './ibm/index.js'
import { oracle } from './oracle/index.js'
import { hardware } from './hardware/index.js'
import { arch } from './arch/index.js'
import { qpuFuseEnv, qpuHostOf } from './recognize.js'
import type { BindingSpec, DriverReading, DriverResult, ProviderModule, ProviderName, QpuEnv } from './types.js'

export { PROVIDERS, ops, OPS_CRUD, OPS_FETCH, OPS_SEND, OPS_QUERY, OPS_RUN, OPS_GET, spec } from './types.js'
export type { ProviderName, BindingSpec, DriverReading, DriverResult, ProviderModule, QpuEnv } from './types.js'
export { qpuKeyOf, providerOf, genericDrive, present, readingsOf } from './drive.js'
export { mockStub, mockEnvFrom } from './mock.js'
export { qpuFuseEnv, qpuHostOf, ARCH_ALIAS, type QpuHost } from './recognize.js'

export const qpuProvidersOf = (): readonly ProviderModule[] =>
  [cloudflare, google, aws, azure, ibm, oracle, hardware, arch]

export const qpuProviderOf = (name: string): ProviderModule | undefined =>
  qpuProvidersOf().find((p) => p.name === name)

const allSpecs = (): BindingSpec[] => qpuProvidersOf().flatMap((p) => [...p.bindings])

export const qpuFusedEnvOf = (env?: QpuEnv): QpuEnv => qpuFuseEnv(env, allSpecs())

export const qpuBindingsOf = (env?: QpuEnv, provider?: string): DriverReading[] => {
  const fused = qpuFusedEnvOf(env)
  const mods = provider ? qpuProvidersOf().filter((p) => p.name === provider) : [...qpuProvidersOf()]
  return mods.flatMap((p) => p.readings(fused))
}

export async function qpuDrive(
  env: QpuEnv | undefined,
  provider: string,
  kind: string,
  op: string,
  args: Record<string, unknown> = {},
): Promise<DriverResult> {
  const p = qpuProviderOf(provider)
  if (!p) {
    return { provider: provider as ProviderName, kind, bound: false, op, ok: false, error: 'no such provider' }
  }
  return p.drive(qpuFusedEnvOf(env), kind, op, args)
}

export const qpuRecognizeOf = (env?: QpuEnv) => {
  const host = qpuHostOf()
  const bindings = qpuBindingsOf(env)
  const bound = bindings.filter((b) => b.bound)
  const byProvider = qpuProvidersOf().map((p) => {
    const rows = bindings.filter((b) => b.provider === p.name)
    return { name: p.name, bound: rows.filter((r) => r.bound).length, empty: rows.filter((r) => !r.bound).length }
  })
  return {
    fused: true as const,
    chip: { name: 'QPU' as const, seat: 'empty' as const, admits: 'nothing' },
    host,
    bound: bound.length,
    empty: bindings.length - bound.length,
    total: bindings.length,
    byProvider,
    bindings,
  }
}
