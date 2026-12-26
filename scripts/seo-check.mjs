// SEO release check. Reads raw HTML, i.e. what a crawler gets before any JS runs.
// Usage: npm run test:seo -- http://localhost:3000   (defaults to production)
const base = (process.argv[2] || 'https://wooders.rw').replace(/\/+$/, '')
const failures = []
const check = (ok, message) => ok || failures.push(message)
const get = (path) => fetch(base + path, { redirect: 'manual', signal: AbortSignal.timeout(30_000) })
const all = (html, regex) => [...html.matchAll(regex)].map((m) => m[1])

const sitemap = await (await get('/sitemap.xml')).text()
const urls = all(sitemap, /<loc>(.*?)<\/loc>/g)
const paths = urls.map((url) => new URL(url).pathname)
check(paths.some((p) => p.startsWith('/products/')), 'sitemap has no products')

const pages = await Promise.all(
  paths.map(async (path, i) => {
    const res = await get(path)
    const html = await res.text()
    const [title] = all(html, /<title>(.*?)<\/title>/g)
    const [canonical] = all(html, /<link rel="canonical" href="(.*?)"/g)

    check(res.status === 200, `${path}: status ${res.status}`)
    check(title, `${path}: no title`)
    check(!/<meta name="robots" content="[^"]*noindex/.test(html), `${path}: noindex but in sitemap`)
    check(canonical?.replace(/\/$/, '') === urls[i].replace(/\/$/, ''), `${path}: canonical is ${canonical}`)
    check(all(html, /(<h1)[\s>]/g).length === 1, `${path}: needs exactly one h1`)
    check(/<meta name="description" content="[^"]+"/.test(html), `${path}: no description`)
    check(/<meta property="og:image" content="http/.test(html), `${path}: no share image`)
    check(!html.includes(';base64,'), `${path}: inline base64 image`)
    for (const json of all(html, /<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
      try {
        JSON.parse(json)
      } catch {
        failures.push(`${path}: invalid JSON-LD`)
      }
    }
    return { path, title, links: all(html, /<a [^>]*href="(\/[^"#?]*)/g) }
  })
)

const titles = pages.map((p) => p.title)
check(new Set(titles).size === titles.length, 'duplicate titles')
for (const { path } of pages) {
  check(
    pages.some((p) => p.path !== path && p.links.includes(path)),
    `${path}: orphan, no other page links to it`
  )
}
await Promise.all(
  ['/products/does-not-exist', '/collection/does-not-exist'].map(async (path) => {
    const { status } = await get(path)
    check(status === 404, `${path}: soft 404 (status ${status})`)
  })
)

console.log(failures.length ? failures.join('\n') : `OK: ${pages.length} pages`)
process.exitCode = failures.length ? 1 : 0
