/**
 * Adds the product websites' pages (collected by their own postbuild step) to the main sitemap.xml,
 * so one sitemap and one robots.txt cover the whole domain.
 */
import { readFile, writeFile, readdir } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const file = path.join(root, 'dist/sitemap.xml')
let xml = await readFile(file, 'utf8')
const today = new Date().toISOString().slice(0, 10)
let added = 0
for (const dir of await readdir(path.join(root, 'products'))) {
  let urls
  try { urls = JSON.parse(await readFile(path.join(root, 'products', dir, '.sitemap-urls.json'), 'utf8')) } catch { throw new Error(`Missing sitemap data for products/${dir}. Did its build run?`) }
  const rows = urls.filter((u) => !xml.includes(`<loc>${u}</loc>`)).map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`)
  added += rows.length
  xml = xml.replace('</urlset>', `${rows.join('\n')}\n</urlset>`)
}
await writeFile(file, xml)
console.log(`merge-sitemap: added ${added} product URLs`)
