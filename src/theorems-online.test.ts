// One GET of uuidna.com/sitemap.xml discovers thousands of live theorem doors.
// Occupancy cites those HTTPS named doors; it does not mint keys and does not crawl.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { THEOREM_HOST } from './standing.js'
import { qpuUnrealTheoremsOf } from './theorems.js'

const SITEMAP = 'https://uuidna.com/sitemap.xml'

const keysOfSitemap = (xml: string): string[] => {
  const prefix = `${THEOREM_HOST}/`
  const out: string[] = []
  const seen = new Set<string>()
  const re = /<loc>([^<]+)<\/loc>/g
  for (let m = re.exec(xml); m; m = re.exec(xml)) {
    const loc = m[1]!
    if (!loc.startsWith(prefix)) continue
    const key = loc.slice(prefix.length)
    if (!key || key.includes('/') || seen.has(key)) continue
    seen.add(key)
    out.push(key)
  }
  return out
}

test('one pass discovers thousands of uuidna.com theorems covering occupancy-cited axioms', async (t) => {
  let xml = ''
  try {
    const res = await fetch(SITEMAP)
    assert.equal(res.status, 200, 'sitemap must answer')
    xml = await res.text()
  } catch {
    t.skip('no network egress — constructor holds still cite HTTPS named doors')
    return
  }

  const online = new Set(keysOfSitemap(xml))
  assert.ok(online.size >= 1000, `expected thousands of /theorem/ doors, got ${online.size}`)
  assert.equal(xml.includes('<sitemap>'), false, 'one pass: a sitemap index would be a second fetch')

  const theorems = qpuUnrealTheoremsOf()
  assert.equal(theorems.holds, true)
  for (const row of theorems.census) {
    assert.equal(row.href, `${THEOREM_HOST}/${row.slug}`)
  }

  const learned = [
    'n_qubit_dimension',
    'fstop_14_rounds_sqrt_two',
    'fstop_squared_is_exact_power',
    'door_of_the_referrer',
    'angles_close',
    'polarity_angles_are_the_system_counts',
    'law_of_reflection',
    'seal_ten',
    've_fourteen_faces',
  ]
  for (const key of learned) assert.ok(online.has(key), `${key} is a live theorem door`)

  const cited = [...new Set(theorems.faces.map((f) => f.name).concat(theorems.census.map((c) => c.slug)))]
  const live = cited.filter((key) => online.has(key))
  assert.ok(live.length > 0, 'occupancy census names at least one live theorem door')
})
