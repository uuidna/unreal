import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { QPU_HOST } from './hologram.js'
import { qpuFirmwareOf, qpuUnrealPluginHolds, qpuUnrealPluginOf, QPU_ASSETS, QPU_COMPATIBILITY_DATE, QPU_COMPATIBILITY_FLAGS, QPU_PAYLOAD_API, QPU_WORKER_ENTRY } from './firmware.js'
import { QPU_WORKER } from './blueprint.js'
import { handleQpuFetch } from './edge.js'
import { qpuRoutesOf, qpuSeoAuditOf } from './seo.js'
import { payloadUiCssOf, payloadUiHtmlOf, qpuUnrealFindHolds, qpuUnrealFindOf } from './seed.js'

const ROOT = join(import.meta.dirname, '..')
const wrangler = readFileSync(join(ROOT, 'wrangler.toml'), 'utf8')
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')) as {
  scripts: Record<string, string>
  bin?: Record<string, string>
  dependencies?: Record<string, string>
  devDependencies?: Record<string, string>
}
const seed = readFileSync(join(ROOT, 'src/seed.ts'), 'utf8')
const edge = readFileSync(join(ROOT, 'src/edge.ts'), 'utf8')

test('Payload UI firmware constructor fuses host, assets path, and invisible hologram', () => {
  const fw = qpuFirmwareOf()
  assert.equal(fw.name, 'payload-ui')
  assert.equal(fw.role, 'hologram')
  assert.equal(fw.visible, false)
  assert.equal(fw.assets, QPU_ASSETS)
  assert.equal(fw.host, QPU_HOST)
  assert.equal(fw.console.script, 'unreal')
  assert.equal(fw.plugin.will, true)
  assert.equal(fw.plugin.payload, true)
  assert.equal(fw.plugin.payloadUi, true)
  assert.equal(fw.plugin.firmware, 'payload-ui')
  assert.equal(fw.plugin.mounted, false)
  assert.equal(fw.plugin.id, 'hologram')
  assert.equal(fw.plugin.script, 'unreal')
  assert.equal(fw.plugin.pwa, true)
  assert.equal(fw.plugin.replica, false)
  assert.equal(qpuUnrealPluginHolds(qpuUnrealPluginOf(true)), true)
  assert.equal(qpuUnrealPluginOf(true).mounted, true)
  assert.equal(QPU_HOST, 'unreal.uuidna.com')
  assert.equal(QPU_WORKER, 'uuidna-unreal')
})

test('wrangler ASSETS bind the same Payload UI dist the firmware names without VitePress', () => {
  const fw = qpuFirmwareOf()
  assert.match(wrangler, /^name = "uuidna-unreal"/m)
  assert.match(wrangler, new RegExp(`^main = "${QPU_WORKER_ENTRY}"`, 'm'))
  assert.match(wrangler, new RegExp(`compatibility_date = "${QPU_COMPATIBILITY_DATE}"`))
  assert.equal(QPU_COMPATIBILITY_DATE, '2026-12-01')
  assert.deepEqual([...QPU_COMPATIBILITY_FLAGS], ['webcrypto_modern_algorithms'])
  assert.match(wrangler, /^compatibility_flags = \["webcrypto_modern_algorithms"\]$/m)
  assert.match(wrangler, /run_worker_first = \[/)
  assert.match(wrangler, /"!\/assets\/\*"/)
  assert.match(wrangler, /binding = "ASSETS"/)
  assert.match(wrangler, new RegExp(`directory = "\\./${fw.assets.replace(/\//g, '\\/')}"`))
  assert.match(wrangler, /QPU_HOST = "unreal\.uuidna\.com"/)
  assert.match(wrangler, /pattern = "unreal\.uuidna\.com"/)
  assert.match(wrangler, /custom_domain = true/)
  assert.equal(existsSync(join(ROOT, 'docs/.vitepress')), false)
  assert.equal(pkg.dependencies?.vitepress, undefined)
  assert.equal(pkg.devDependencies?.vitepress, undefined)
})

test('Payload UI seed uses CRUD payload.find with zero GraphQL and emits semantic HTML', () => {
  assert.match(seed, /QPU_PAYLOAD_API/)
  assert.doesNotMatch(seed, /graphql/i)
  assert.doesNotMatch(seed, /\/api\/graphql/)
  assert.equal(QPU_PAYLOAD_API.graphql, false)
  assert.equal(QPU_PAYLOAD_API.local, 'crud')
  assert.equal(QPU_PAYLOAD_API.ui, 'payload-ui')
  assert.equal(QPU_PAYLOAD_API.hooks, 'afterChange')
  assert.equal(QPU_PAYLOAD_API.find, 'payload.find')
  const pack = qpuUnrealFindOf()
  assert.equal(qpuUnrealFindHolds(pack), true)
  const css = payloadUiCssOf()
  assert.match(css, /--qpu-fold:/)
  const html = payloadUiHtmlOf('/', { pack })
  assert.match(html, /data-engine="unreal"/)
  assert.match(html, /data-firmware="payload-ui"/)
  assert.match(html, /<main id="main">/)
  assert.match(html, /<link rel="stylesheet" href="\/assets\/payload-ui\.css">/)
  assert.ok(existsSync(join(ROOT, 'docs/dist/index.html')))
  assert.ok(existsSync(join(ROOT, 'docs/dist/hardware.html')))
  assert.ok(existsSync(join(ROOT, 'docs/dist/face/0.html')))
})

test('docs do not import VitePress theme or src internals directly', () => {
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
      const p = join(dir, e.name)
      if (e.isDirectory()) {
        if (e.name === 'dist' || e.name === 'cache' || e.name === '.temp') return []
        return walk(p)
      }
      return /\.(md|vue|ts|css)$/.test(e.name) ? [p] : []
    })
  for (const file of walk(join(ROOT, 'docs'))) {
    const text = readFileSync(file, 'utf8')
    assert.doesNotMatch(text, /vitepress\/theme/, file)
    assert.doesNotMatch(text, /\.vitepress\/hologram\.data/, file)
    assert.doesNotMatch(text, /<Qpu[A-Z]/, file)
    assert.doesNotMatch(text, /Qpu[A-Z]\w*\.vue/, file)
    if (file.endsWith('.md') || file.endsWith('.vue') || file.endsWith('.paths.ts')) {
      assert.doesNotMatch(text, /from ['"][^'"]*\/src\//, file)
    }
  }
})

test('edge fuses HTML to ASSETS with Payload UI cache epoch headers and JSON when Accept is not html', async () => {
  assert.match(edge, /Same doors, two readings: Accept text\/html → site; otherwise JSON/)
  const env = {
    ASSETS: {
      fetch: async () => new Response('<html data-firmware="payload-ui">hologram</html>', {
        headers: { 'content-type': 'text/html' },
      }),
    },
  }
  const html = await handleQpuFetch(new Request(`https://${QPU_HOST}/`, { headers: { accept: 'text/html' } }), env)
  assert.equal(html.status, 200)
  assert.equal(html.headers.get('x-qpu-frontend'), 'payload-ui')
  assert.ok(html.headers.get('x-qpu-payload-cache-epoch'))
  assert.match(await html.text(), /data-firmware="payload-ui"/)
  const json = await handleQpuFetch(new Request(`https://${QPU_HOST}/`))
  assert.match(json.headers.get('content-type') ?? '', /json/)
  const body = await json.json() as { host: string; machine: { seat: { seat: string } } }
  assert.equal(body.host, QPU_HOST)
  assert.equal(body.machine.seat.seat, 'empty')
})

test('worker.js executable fetch occupies unreal.uuidna.com', async () => {
  const { default: worker } = await import(pathToFileURL(join(ROOT, 'worker.js')).href) as {
    default: { fetch: (request: Request, env?: object) => Promise<Response> }
  }
  assert.equal(typeof worker.fetch, 'function')
  const seat = await worker.fetch(new Request(`https://${QPU_HOST}/seat`), {})
  assert.equal(seat.status, 200)
  const body = await seat.json() as { name: string; seat: string; admits: string }
  assert.equal(body.name, 'QPU')
  assert.equal(body.seat, 'empty')
  assert.equal(body.admits, 'nothing')
  const html = await worker.fetch(new Request(`https://${QPU_HOST}/hologram`, { headers: { accept: 'text/html' } }), {
    ASSETS: {
      fetch: async () => new Response('<html data-engine="unreal" data-firmware="payload-ui">hologram</html>', {
        headers: { 'content-type': 'text/html' },
      }),
    },
  })
  assert.equal(html.status, 200)
  assert.match(await html.text(), /data-engine="unreal"/)
})

test('types are strict and tsc does not emit on error', () => {
  const tsconfig = JSON.parse(readFileSync(join(ROOT, 'tsconfig.json'), 'utf8')) as {
    compilerOptions: { strict?: boolean; noEmitOnError?: boolean; types?: string[] }
  }
  assert.equal(tsconfig.compilerOptions.strict, true)
  assert.equal(tsconfig.compilerOptions.noEmitOnError, true)
  assert.deepEqual(tsconfig.compilerOptions.types, ['node'])
  assert.equal('strictNullChecks' in tsconfig.compilerOptions, false)
})

test('SEO audit stays clean beside the Payload UI hologram', () => {
  const audit = qpuSeoAuditOf()
  assert.equal(audit.ok, true, JSON.stringify(audit.gaps))
  const paths = new Set(qpuRoutesOf().map((r) => r.path))
  assert.ok(paths.has('/hologram'))
})
