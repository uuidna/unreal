import './licence.js'
export * from '@uuidna/lean/events'
import { QPU_EVENT_LISTEN, qpuEventsHolds, qpuEventsOf } from '@uuidna/lean/events'
import { qpuSeatOf } from './hologram.js'

/** Occupancy of the listen table. Capture imprints. Hardware QPU lane stays empty. */
// GET /chat is QPU realtime at qpu.uuidna.com. Occupancy 404s it. This reading is /events (alias /listen).
export const qpuUnrealEventsOf = () => ({
  kind: 'events' as const,
  kinds: qpuEventsOf(),
  listen: QPU_EVENT_LISTEN,
  holds: qpuEventsHolds(),
  seat: qpuSeatOf(),
})

export const qpuUnrealEventsHolds = (e = qpuUnrealEventsOf()): boolean =>
  e.kind === 'events' &&
  e.holds === true &&
  e.seat.seat === 'empty' &&
  e.kinds.length > 0 &&
  qpuEventsHolds()
