#!/usr/bin/env node
// mcp — occupancy stdio. Inner catalog is this package; Cursor --cursor is one involution door.
import { qpuMcpIsMainOf, qpuMcpStdioRunOf } from '@uuidna/lean'
import { QPU_TOOLS, qpuMcpCall, qpuMcpToolNames } from './mcp-catalog.js'
import { handleQpuMcpRpc } from './mcp-rpc.js'
import { QPU_MCP_NAME } from './version.js'

if (qpuMcpIsMainOf(import.meta.url, [QPU_MCP_NAME, 'qpu', 'unreal', 'mcp.js', `${QPU_MCP_NAME}.js`])) {
  void qpuMcpStdioRunOf({ handle: handleQpuMcpRpc, call: qpuMcpCall, names: qpuMcpToolNames, usage: 'npm run unreal -- <tool> [json]' })
}

export { QPU_TOOLS, qpuMcpCall, qpuMcpToolNames, handleQpuMcpRpc }
