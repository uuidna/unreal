// firmware — Payload UI hologram from the QPU config stamp. Payload CMS is the other editor on that stamp. Host is this occupancy.
import './licence.js'
import { QPU_HOST } from './hologram.js'
import {
  QPU_HOLOGRAM_CONSOLE_COMMAND, QPU_HOLOGRAM_SCRIPT_COMMANDS,
  qpuFirmwareOf as qpuInnerFirmwareOf,
  qpuFirmwareHolds as qpuInnerFirmwareHolds,
  qpuHologramCiOf, qpuHologramConsoleOf, qpuHologramPluginHolds, qpuHologramPluginOf, qpuHologramScriptsHolds, qpuHologramScriptsOf,
} from '@uuidna/lean'
export {
  qpuConfigOf, qpuConfigHolds, qpuPayloadOf, qpuPayloadHolds,
  QPU_ASSETS, QPU_COMPATIBILITY_DATE, QPU_COMPATIBILITY_FLAGS, QPU_WORKER_ENTRY, QPU_PAYLOAD_PIN, QPU_PAYLOAD_PACKAGES, QPU_PAYLOAD_PLUGINS,
  QPU_SHARED, QPU_EDITORS, QPU_PAYLOAD_API, QPU_PAYLOAD_COLLECTIONS, QPU_PAYLOAD_LEXICAL, QPU_PAYLOAD_NESTING, QPU_PAYLOAD_TELEPORT,
  QPU_HOLOGRAM_POINT_SCRIPTS, QPU_HOLOGRAM_SCRIPT_COMMANDS, QPU_HOLOGRAM_CONSOLE_COMMAND, QPU_REPLICA_PLUGINS,
  QPU_CAPACITY_WAVES, QPU_CAPACITY_KERNEL,
  qpuHologramScriptsOf, qpuHologramCiOf, qpuHologramScriptsHolds, qpuHologramConsoleOf,
  qpuHologramPluginOf, qpuHologramPluginHolds,
  qpuReplicaPluginOf, qpuReplicaPluginsOf, qpuReplicaPluginsHolds,
  qpuCapacityWavesOf, qpuCapacityWavesHolds,
} from '@uuidna/lean'

/** Occupancy occupies the hologram plugin. Namesake script. Mounted at will. Occupancy 404s /pwa. */
export const qpuUnrealPluginOf = (mounted = false) => qpuHologramPluginOf(mounted, 'unreal')

export const qpuUnrealPluginHolds = (p = qpuUnrealPluginOf()): boolean =>
  p.script === 'unreal' &&
  qpuHologramPluginHolds({ ...p, script: 'qpu' })

/** Inverse hologram five plus namesake console. Occupancy `build` extends the hologram command. */
export const qpuUnrealScriptsOf = () => {
  const hologram = qpuHologramScriptsOf()
  const console = qpuHologramConsoleOf('unreal')
  const plugin = qpuUnrealPluginOf()
  return {
    hologram,
    ci: qpuHologramCiOf(),
    console,
    plugin,
    commands: {
      prepare: QPU_HOLOGRAM_SCRIPT_COMMANDS.prepare,
      build: 'rm -rf dist && tsc -p tsconfig.json',
      'docs:build': QPU_HOLOGRAM_SCRIPT_COMMANDS['docs:build'],
      ship: QPU_HOLOGRAM_SCRIPT_COMMANDS.ship,
      unreal: QPU_HOLOGRAM_CONSOLE_COMMAND,
      ci: qpuHologramCiOf(),
    },
    hardware: 'any' as const,
    binds: false as const,
    seat: console.seat,
    when: 'never' as const,
    fetches: 0 as const,
  }
}

export const qpuUnrealScriptsHolds = (s = qpuUnrealScriptsOf()): boolean =>
  qpuHologramScriptsHolds(s.hologram) &&
  qpuUnrealPluginHolds(s.plugin) &&
  s.ci === qpuHologramCiOf() &&
  s.console.script === 'unreal' &&
  s.console.command === QPU_HOLOGRAM_CONSOLE_COMMAND &&
  s.console.hardware === 'any' &&
  s.commands.unreal === QPU_HOLOGRAM_CONSOLE_COMMAND &&
  s.commands.build.startsWith('rm -rf dist') &&
  s.commands.ci === s.ci &&
  s.hardware === 'any' &&
  s.binds === false &&
  s.fetches === 0

export const qpuFirmwareOf = () => ({
  ...qpuInnerFirmwareOf(),
  host: QPU_HOST,
  console: qpuHologramConsoleOf('unreal'),
  plugin: qpuUnrealPluginOf(),
})

export const qpuFirmwareHolds = (fw = qpuFirmwareOf()): boolean => {
  const inner = qpuInnerFirmwareOf()
  return (
    fw.host === QPU_HOST &&
    fw.console.script === 'unreal' &&
    qpuUnrealPluginHolds(fw.plugin) &&
    qpuInnerFirmwareHolds({ ...fw, host: inner.host, console: inner.console, plugin: inner.plugin })
  )
}
