import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { QPU_DEV_PACKAGES, QPU_PKG_STAMP, qpuPackagesHolds, qpuPackagesOf } from './packages.js'
import { QPU_CONFIG_PINS, QPU_NODE } from '@uuidna/qpu'
import { QPU_MCP_NAME, QPU_VERSION } from './version.js'

test('inner QPU and Lean keys are the runtime deps; exact allowlisted pins; stamp matches package.json', () => {
  const p = qpuPackagesOf()
  assert.equal(p.runtime, 2)
  assert.deepEqual(new Set(p.runtimeNames), new Set(['@uuidna/qpu', '@uuidna/lean']))
  assert.deepEqual(p.unknown, [])
  assert.deepEqual(p.missing, [])
  assert.deepEqual(p.floating, [])
  assert.equal(p.exact, true)
  assert.equal(p.dev, QPU_DEV_PACKAGES.length)
  assert.equal(QPU_CONFIG_PINS.typescript, '7.0.2')
  assert.equal(QPU_CONFIG_PINS.wrangler, '4.130.0')
  assert.equal(qpuPackagesHolds(), true)
  assert.deepEqual(QPU_PKG_STAMP.devDependencies, { ...QPU_CONFIG_PINS })
  assert.equal(QPU_PKG_STAMP.engines?.node, QPU_NODE)
  const file = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'package.json'), 'utf8')) as {
    name: string
    version: string
    dependencies?: Record<string, string>
    devDependencies?: Record<string, string>
    engines?: { node?: string }
    scripts?: Record<string, string>
    bin?: Record<string, string>
  }
  assert.deepEqual(file.dependencies ?? {}, { '@uuidna/qpu': 'file:../qpu', '@uuidna/lean': 'file:../lean' })
  assert.deepEqual(file.devDependencies, QPU_PKG_STAMP.devDependencies)
  assert.equal(file.engines?.node, QPU_PKG_STAMP.engines?.node)
  assert.equal(QPU_PKG_STAMP.version, file.version)
  assert.equal(QPU_PKG_STAMP.name, file.name)
  assert.equal(QPU_VERSION, file.version, 'MCP initialize and the stamp must advertise package.json')
  assert.equal(file.bin?.unreal, './dist/mcp.js')
  assert.equal(file.scripts?.unreal, 'node dist/mcp.js')
  assert.equal(file.scripts?.ci, 'npm run docs:build && npm test')
})

test('MCP initialize advertises the package version', async () => {
  const { handleQpuMcpRpc } = await import('./mcp-rpc.js')
  const init = await handleQpuMcpRpc({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} }) as {
    result: { protocolVersion: string; serverInfo: { name: string; version: string } }
  }
  assert.equal(init.result.serverInfo.name, QPU_MCP_NAME)
  assert.equal(init.result.serverInfo.version, QPU_VERSION)
})
