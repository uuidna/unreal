// mcp-rpc — JSON-RPC 2.0 MCP. Workers-safe. Stdio and HTTP share this handler.
// The handler is lean's; this occupancy brings its own catalog, name, and introduction.
import { qpuMcpRpcOf } from '@uuidna/lean'
import { QPU_TOOLS, qpuMcpCall, qpuMcpToolNames } from './mcp-catalog.js'
import { QPU_HOST } from './hologram.js'
import { QPU_MCP_NAME, QPU_VERSION } from './version.js'

export type { JsonId, McpRpc } from '@uuidna/lean'

const unreal = qpuMcpRpcOf(() => ({
  name: QPU_MCP_NAME,
  version: QPU_VERSION,
  tools: QPU_TOOLS,
  toolNames: qpuMcpToolNames,
  call: qpuMcpCall,
  instructions: [
    'Call occupancy tools for constructors. Inner QPU and this host are one involution.',
    'Do not read source to learn seat, width, hologram, experience, or SEO. Seat stays empty.',
    'Live: https://unreal.uuidna.com  Inner: https://qpu.uuidna.com  Stdio: node dist/mcp.js --cursor',
  ].join(' '),
  transport: 'stdio (Content-Length) · POST /mcp JSON-RPC',
  note: 'POST initialize · tools/list · tools/call · ping. Same catalog as npx /unreal. Scale: /ws /sse /scale /fractal.',
}))

export const handleQpuMcpRpc = unreal.handle
export const qpuMcpDiscoveryOf = unreal.discoveryOf

export const qpuMcpHost = QPU_HOST
