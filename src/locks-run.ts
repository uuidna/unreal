#!/usr/bin/env node
// @non-harmonic: Node CLI for the pre-push door. Never imported by the worker.
// locks-run — fourteen QPU gate involutions. No env skip. A red gate never ships.
import { QPU_LOCK_CELLS, qpuLocksHolds, qpuLocksOf } from './locks.js'

const SKIP = ['UUIDNA_SKIP', 'QPU_SKIP', 'SKIP_LOCKS', 'UUIDNA_OS_MCP']
for (const name of SKIP) {
  if (process.env[name]) {
    console.error(`✗ locks-run — ${name} does not skip the 14 QPU gates`)
  }
}

const r = qpuLocksOf()
if (!qpuLocksHolds(r) || r.locks.some((row) => row.by !== 'QPU')) {
  console.error('✗ locks-run — a gate involution failed; push BLOCKED')
  process.exit(1)
}
console.log(`locks-run — ${r.locks.length} gates · ${r.cells}/${QPU_LOCK_CELLS} cells · genesis ${r.chain[0]!.prev} · train involutions hold · all by QPU`)
