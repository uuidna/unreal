import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { QPU_HOST } from './hologram.js'
import { qpuFirmwareOf, qpuUnrealPluginHolds, qpuUnrealPluginOf, QPU_ASSETS, QPU_COMPATIBILITY_DATE, QPU_COMPATIBILITY_FLAGS, QPU_PAYLOAD_API, QPU_WORKER_ENTRY } from './firmware.js'
import { QPU_WORKER } from './blueprint.js'
import { handleQpuFetch } from './edge.js'
import { qpuRoutesOf, qpuSeoAuditOf } from './seo.js'

const ROOT = join(import.meta.dirname, '..')
const wrangler = readFileSync(join(ROOT, 'wrangler.toml'), 'utf8')
const layout = readFileSync(join(ROOT, 'docs/.vitepress/theme/Layout.vue'), 'utf8')
const theme = readFileSync(join(ROOT, 'docs/.vitepress/theme/index.ts'), 'utf8')
const autoload = readFileSync(join(ROOT, 'docs/.vitepress/theme/autoload.ts'), 'utf8')
const config = readFileSync(join(ROOT, 'docs/.vitepress/config.ts'), 'utf8')
const css = readFileSync(join(ROOT, 'docs/.vitepress/theme/style.css'), 'utf8')
const loader = readFileSync(join(ROOT, 'docs/.vitepress/hologram.data.ts'), 'utf8')
const seed = readFileSync(join(ROOT, 'src/seed.ts'), 'utf8')
const edge = readFileSync(join(ROOT, 'src/edge.ts'), 'utf8')

test('VitePress firmware constructor fuses host, assets path, and invisible hologram', () => {
  const fw = qpuFirmwareOf()
  assert.equal(fw.name, 'vitepress')
  assert.equal(fw.role, 'hologram')
  assert.equal(fw.visible, false)
  assert.equal(fw.assets, QPU_ASSETS)
  assert.equal(fw.host, QPU_HOST)
  assert.equal(fw.console.script, 'unreal')
  assert.equal(fw.plugin.will, true)
  assert.equal(fw.plugin.payload, true)
  assert.equal(fw.plugin.vitepress, true)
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

test('wrangler ASSETS bind the same VitePress dist the firmware names', () => {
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
})

test('VitePress theme paints hologram firmware; VP tokens bind QPU planes', () => {
  assert.match(layout, /data-firmware="vitepress"/)
  assert.match(layout, /data-engine="unreal"/)
  assert.match(layout, /data\.tokens/)
  assert.match(css, /--vp-c-brand-1:\s*hsl\(calc\(var\(--qpu-fold\)/)
  assert.match(css, /singularity — VitePress tokens ARE the hologram planes/)
  assert.match(loader, /defineLoader/)
  assert.match(loader, /qpuUnrealFindOf/)
  assert.match(loader, /payload\.find/)
  assert.match(loader, /src\/seed\.ts/)
  assert.doesNotMatch(loader, /qpuUnrealEngineOf/)
  assert.doesNotMatch(loader, /qpuHologramOf/)
  assert.match(seed, /qpuHologramOf/)
  assert.match(seed, /qpuUnrealEngineOf/)
  assert.match(seed, /qpuUnrealScanOf/)
  assert.match(loader, /src\/scan\.ts/)
  assert.match(seed, /qpuUnrealTradingOf/)
  assert.match(loader, /src\/trading\.ts/)
  assert.match(seed, /qpuUnrealHardwareOf/)
  assert.match(loader, /src\/hardware\.ts/)
  assert.match(seed, /qpuUnrealTheoremsOf/)
  assert.match(loader, /src\/theorems\.ts/)
  assert.match(seed, /qpuUnrealCernOf/)
  assert.match(loader, /src\/cern\.ts/)
  assert.match(seed, /qpuUnrealAxiomsOf/)
  assert.match(loader, /src\/axioms\.ts/)
  assert.match(seed, /qpuUnrealSolutionsOf/)
  assert.match(loader, /src\/solutions\.ts/)
  assert.match(seed, /qpuUnrealModelsOf/)
  assert.match(loader, /src\/models\.ts/)
  assert.match(seed, /qpuUnrealCodecOf/)
  assert.match(loader, /src\/codec\.ts/)
  assert.match(seed, /qpuUnrealIntrudersOf/)
  assert.match(loader, /src\/intruders\.ts/)
  assert.match(seed, /qpuDirectionOf/)
  assert.match(seed, /qpuUnrealWorldsOf/)
  assert.match(seed, /qpuUnrealStandingOf/)
  assert.match(loader, /src\/standing\.ts/)
  assert.match(seed, /qpuUnrealExperienceOf/)
  assert.match(loader, /src\/experience\.ts/)
  assert.match(seed, /qpuUnrealLiveOf/)
  assert.match(loader, /src\/live\.ts/)
  assert.match(seed, /qpuUnrealEventsOf/)
  assert.match(loader, /src\/events\.ts/)
  assert.match(seed, /qpuUnrealBootOf/)
  assert.match(loader, /src\/boot\.ts/)
  assert.match(seed, /qpuUnrealTranslatorOf/)
  assert.match(loader, /src\/translator\.ts/)
  assert.match(seed, /qpuWidgetsOf/)
  assert.match(loader, /src\/widgets\.ts/)
  assert.match(seed, /QPU_PAYLOAD_API/)
  assert.doesNotMatch(loader, /graphql/i)
  assert.doesNotMatch(loader, /\/api\/graphql/)
  assert.doesNotMatch(seed, /graphql/i)
  assert.doesNotMatch(seed, /\/api\/graphql/)
  assert.equal(QPU_PAYLOAD_API.graphql, false)
  assert.equal(QPU_PAYLOAD_API.local, 'crud')
  assert.equal(QPU_PAYLOAD_API.vitepress, 'loader')
  assert.equal(QPU_PAYLOAD_API.find, 'payload.find')
})

test('theme views autoload by basename; docs read the JSON door', () => {
  assert.match(autoload, /import\.meta\.glob/)
  assert.match(autoload, /pageViewOf/)
  assert.match(autoload, /pagePropsOf/)
  assert.match(autoload, /chromeOf/)
  assert.match(layout, /pageViewOf/)
  assert.match(layout, /pageProps/)
  assert.match(layout, /chromeOf/)
  assert.match(config, /frontmatter\.reading/)
  assert.match(config, /loadHologramOf/)
  assert.doesNotMatch(config, /handleQpuFetch/)
  assert.match(config, /page\.title = seo\.title/)
  assert.doesNotMatch(theme, /app\.component\(['"]/)
  assert.doesNotMatch(theme, /from ['"]\.\/.+\.vue['"]/)
  assert.doesNotMatch(layout, /from ['"]\.\/.+\.vue['"]/)
  assert.doesNotMatch(layout, /<(Movie|Search|Sidebar|Seat|Donate|Lattice)\b/)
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
    // TODO: lock occupancy md: no startsWith chrome notes, no from '/unreal', no <Lattice>
    assert.doesNotMatch(text, /<Qpu[A-Z]/, file)
    assert.doesNotMatch(text, /Qpu[A-Z]\w*\.vue/, file)
    if (file.endsWith('.md') || file.endsWith('.vue') || file.endsWith('.paths.ts')) {
      assert.doesNotMatch(text, /from ['"][^'"]*\/src\//, file)
    }
  }
})

test('VitePress nav and sidebar are the QPU chrome API, not hand-typed paths', () => {
  assert.match(config, /loadHologramOf/)
  assert.doesNotMatch(config, /handleQpuFetch/)
  assert.match(seed, /qpuNavOf/)
  assert.match(seed, /qpuSidebarMapOf/)
  assert.match(seed, /qpuViteDoorsOf/)
  assert.match(seed, /qpuGatewaysOf/)
  assert.match(loader, /payload\.find/)
  const sidebar = readFileSync(join(ROOT, 'docs/.vitepress/theme/Sidebar.vue'), 'utf8')
  const search = readFileSync(join(ROOT, 'docs/.vitepress/theme/Search.vue'), 'utf8')
  const lattice = readFileSync(join(ROOT, 'docs/.vitepress/theme/Lattice.vue'), 'utf8')
  assert.match(sidebar, /useData/)
  assert.match(sidebar, /theme\.value\.sidebar/)
  assert.match(sidebar, /withBase/)
  assert.match(search, /hologram\.data/)
  assert.match(search, /withBase/)
  assert.match(search, /hrefOf/)
  assert.match(lattice, /hologram\.data/)
  assert.match(lattice, /withBase\(`\/face\/\$\{/)
})

test('edge fuses HTML to ASSETS and JSON when Accept is not html', async () => {
  assert.match(edge, /Same doors, two readings: Accept text\/html → site; otherwise JSON/)
  const env = {
    ASSETS: {
      fetch: async () => new Response('<html data-firmware="vitepress">hologram</html>', {
        headers: { 'content-type': 'text/html' },
      }),
    },
  }
  const html = await handleQpuFetch(new Request(`https://${QPU_HOST}/`, { headers: { accept: 'text/html' } }), env)
  assert.equal(html.status, 200)
  assert.match(await html.text(), /data-firmware="vitepress"/)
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
      fetch: async () => new Response('<html data-engine="unreal" data-firmware="vitepress">hologram</html>', {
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

test('SEO audit stays clean beside the VitePress hologram', () => {
  const audit = qpuSeoAuditOf()
  assert.equal(audit.ok, true, JSON.stringify(audit.gaps))
  const paths = new Set(qpuRoutesOf().map((r) => r.path))
  assert.ok(paths.has('/hologram'))
})
