/**
 * Post-build: writes a static HTML file per route (title, description, canonical, Open Graph, JSON-LD and a short
 * no-JavaScript fallback) so search engines and link previews see the right data, plus 404.html, sitemap.xml and robots.txt.
 * Set VITE_SITE_URL to the real address before building.
 */
import { build } from 'esbuild'
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.resolve(root, '../../dist/products/water-o-water')
const cache = path.join(root, 'node_modules/.cache')
await mkdir(cache, { recursive: true })

async function load(entry, name) {
  const out = path.join(cache, name)
  await build({
    entryPoints: [path.join(root, entry)], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error',
    external: ['lucide-react'], banner: { js: "import { createRequire } from 'module'; const require = createRequire(import.meta.url);" },
    define: { 'import.meta.env': 'undefined' },
  })
  return import(pathToFileURL(out).href + `?t=${Date.now()}`)
}

const { SEO } = await load('src/data/seo.ts', 'seo-build.mjs')
const { SITE, LINKS } = await load('src/config/site.ts', 'site-build.mjs')
const URL_ = SITE.url
const BASE = SITE.base

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const canon = (p) => (p === '/' ? `${URL_}${BASE}/` : `${URL_}${BASE}${p}/`)
const template = await readFile(path.join(dist, 'index.html'), 'utf8')

const homeLd = [
  { '@context': 'https://schema.org', '@type': 'Organization', name: SITE.owner.name, legalName: SITE.owner.legalName, url: SITE.owner.url, email: SITE.owner.email, telephone: SITE.owner.phone,
    address: { '@type': 'PostalAddress', streetAddress: 'New No 49, Kayyeethe Millath Nagar, Mangadu, Sriperumbudur', addressLocality: 'Kanchipuram', addressRegion: 'Tamil Nadu', postalCode: '600122', addressCountry: 'IN' } },
  { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, alternateName: ['WoW', 'WoW Water Delivery App', 'Water O Water'], url: `${URL_}${BASE}/`, publisher: { '@type': 'Organization', name: SITE.owner.name } },
  { '@context': 'https://schema.org', '@type': 'MobileApplication', name: SITE.name, alternateName: 'WoW', applicationCategory: 'LifestyleApplication', operatingSystem: 'Android',
    description: 'Water delivery app for ordering water cans online. Customers order, suppliers manage orders and riders deliver.', url: `${URL_}${BASE}/`, publisher: { '@type': 'Organization', name: SITE.owner.name },
    ...(LINKS.playStore ? { installUrl: LINKS.playStore } : {}) },
]
const crumb = (e) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'Fyneer Technologies', item: `${URL_}/` }, { '@type': 'ListItem', position: 2, name: SITE.name, item: `${URL_}${BASE}/` }, { '@type': 'ListItem', position: 3, name: e.h1, item: canon(e.path) } ] })

const NAV = SEO.filter((e) => !e.noindex)

function render(e) {
  const url = canon(e.path)
  const ld = [...(e.path === '/' ? homeLd : e.noindex ? [] : [crumb(e)]), ...(e.extra ? e.extra() : [])]
  const head = [
    `<meta name="description" content="${esc(e.description)}" />`,
    `<meta name="robots" content="${e.noindex ? 'noindex, follow' : 'index, follow'}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:title" content="${esc(e.title)}" />`,
    `<meta property="og:description" content="${esc(e.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${URL_}${BASE}/og-image.jpg" />`,
    `<meta property="og:image:alt" content="${esc(SITE.name)}: water delivery app" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(e.title)}" />`,
    `<meta name="twitter:description" content="${esc(e.description)}" />`,
    `<meta name="twitter:image" content="${URL_}${BASE}/og-image.jpg" />`,
    ...ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`),
  ].join('\n    ')
  const links = NAV.map((n) => `<a href="${BASE}${n.path === '/' ? '/' : n.path + '/'}">${esc(n.h1)}</a>`).join(' | ')
  return template
    .replace(/<title>.*?<\/title>/s, `<title>${esc(e.title)}</title>`)
    .replace(/<meta name="description"[^>]*>\s*/s, '')
    .replace('<!--HEAD-->', head)
    .replace('<div id="root"></div>', `<div id="root"></div>\n    <noscript><main style="font-family:sans-serif;max-width:720px;margin:40px auto;padding:0 20px"><h1>${esc(e.h1)}</h1><p>${esc(e.description)}</p><p>${links}</p><p>Please enable JavaScript to use this website. Support: <a href="mailto:${SITE.owner.email}">${SITE.owner.email}</a></p></main></noscript>`)
}

let n = 0
for (const e of SEO) {
  if (e.path === '/404') continue
  if (e.path === '/') { await writeFile(path.join(dist, 'index.html'), render(e)); n++; continue }
  await mkdir(path.join(dist, e.path), { recursive: true })
  await writeFile(path.join(dist, e.path, 'index.html'), render(e)); n++
}
// The main site's sitemap and robots.txt cover this section: hand the URLs to the root build (scripts/merge-sitemap.mjs).
await writeFile(path.join(root, '.sitemap-urls.json'), JSON.stringify(NAV.map((e) => canon(e.path)), null, 2))
await rm(path.join(cache, 'seo-build.mjs'), { force: true }); await rm(path.join(cache, 'site-build.mjs'), { force: true })
console.log(`postbuild: ${n} route pages in ${path.relative(root, dist)}`)
