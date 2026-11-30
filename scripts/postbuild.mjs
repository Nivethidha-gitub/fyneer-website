/**
 * Post-build step: turns the single-page build into static per-route HTML so crawlers and
 * link previews see correct titles, descriptions and canonical URLs without running JavaScript.
 *  - dist/<route>/index.html for every known route (head tags + a short no-JS fallback)
 *  - dist/404.html (served by the host for unknown URLs, with a real 404 status)
 *  - dist/sitemap.xml and dist/robots.txt
 */
import { build } from 'esbuild'
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const DOMAIN = 'https://fyneer.com'

// Load route metadata from the same TypeScript source the app uses.
const tmp = path.join(root, 'node_modules/.cache/seo-build.mjs')
await build({ entryPoints: [path.join(root, 'src/data/seo.ts')], bundle: true, format: 'esm', platform: 'node', outfile: tmp, packages: 'external', logLevel: 'error' })
const { SEO } = await import(pathToFileURL(tmp).href + `?t=${Date.now()}`)
const { SITE } = await import(pathToFileURL(await bundleSite()).href + `?t=${Date.now()}`)
await rm(tmp, { force: true })

async function bundleSite() {
  const out = path.join(root, 'node_modules/.cache/site-build.mjs')
  await build({ entryPoints: [path.join(root, 'src/config/site.ts')], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' })
  return out
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const canon = (p) => (p === '/' ? `${DOMAIN}/` : `${DOMAIN}${p}/`)
const template = await readFile(path.join(dist, 'index.html'), 'utf8')

const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  legalName: SITE.legalName,
  url: DOMAIN,
  logo: `${DOMAIN}/favicon.svg`,
  email: SITE.email,
  telephone: SITE.phone,
  address: { '@type': 'PostalAddress', streetAddress: SITE.address.street, addressLocality: SITE.address.locality, addressRegion: SITE.address.region, postalCode: SITE.address.postalCode, addressCountry: SITE.address.country },
}

function render(entry) {
  const url = canon(entry.path)
  const head = [
    `<meta name="description" content="${esc(entry.description)}" />`,
    `<meta name="robots" content="${entry.noindex ? 'noindex, follow' : 'index, follow'}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:title" content="${esc(entry.title)}" />`,
    `<meta property="og:description" content="${esc(entry.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${DOMAIN}/og-image.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(entry.title)}" />`,
    `<meta name="twitter:description" content="${esc(entry.description)}" />`,
    `<meta name="twitter:image" content="${DOMAIN}/og-image.png" />`,
    entry.path === '/' ? `<script type="application/ld+json">${JSON.stringify(orgLd)}</script>` : '',
  ].filter(Boolean).join('\n    ')
  let html = template
    .replace(/<title>.*?<\/title>/s, `<title>${esc(entry.title)}</title>`)
    .replace(/<meta name="description"[^>]*>\s*/s, '')
    .replace('<!--HEAD-->', head)
    .replace('<div id="root"></div>', `<div id="root"></div>\n    <noscript><main style="padding:120px 24px;color:#e6ecf7;font-family:sans-serif"><h1>${esc(entry.title)}</h1><p>${esc(entry.description)}</p><p>Please enable JavaScript to use this website, or email <a href="mailto:${SITE.email}">${SITE.email}</a>.</p></main></noscript>`)
  return html
}

let count = 0
for (const entry of SEO) {
  if (entry.path === '/404') { await writeFile(path.join(dist, '404.html'), render(entry)); continue }
  if (entry.path === '/') { await writeFile(path.join(dist, 'index.html'), render(entry)); count++; continue }
  const dir = path.join(dist, entry.path)
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, 'index.html'), render(entry))
  count++
}

const today = new Date().toISOString().slice(0, 10)
const urls = SEO.filter((e) => !e.noindex).map((e) => `  <url><loc>${canon(e.path)}</loc><lastmod>${today}</lastmod></url>`).join('\n')
await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${DOMAIN}/sitemap.xml\n`)
await rm(path.join(root, 'node_modules/.cache/site-build.mjs'), { force: true })
console.log(`postbuild: ${count} route pages, 404.html, sitemap.xml, robots.txt`)
