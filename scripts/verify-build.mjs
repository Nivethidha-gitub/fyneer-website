/**
 * Final build step: fails the build (so Vercel never publishes a broken deployment) unless every product
 * website and its pages exist inside dist/, with asset URLs that point at the product's own base path.
 */
import { readFile, access } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const PRODUCTS = {
  'water-o-water': ['', 'about', 'how-it-works', 'features', 'download', 'login', 'support', 'privacy', 'terms'],
  fyneerflow: ['', 'about', 'how-it-works', 'features', 'get-started', 'login', 'support', 'privacy', 'terms'],
}
const errors = []
const exists = (p) => access(p).then(() => true, () => false)

if (!(await exists(path.join(dist, 'index.html')))) errors.push('dist/index.html (main site) is missing')
for (const [slug, routes] of Object.entries(PRODUCTS)) {
  for (const r of routes) {
    const rel = path.posix.join('products', slug, r, 'index.html')
    const file = path.join(dist, rel)
    if (!(await exists(file))) { errors.push(`dist/${rel} is missing`); continue }
    if (r === '') {
      const html = await readFile(file, 'utf8')
      if (!html.includes(`/products/${slug}/assets/`)) errors.push(`dist/${rel} does not reference /products/${slug}/assets/ (wrong Vite base?)`)
    }
  }
}
if (errors.length) {
  console.error('verify-build FAILED:\n - ' + errors.join('\n - '))
  process.exit(1)
}
console.log(`verify-build: main site + ${Object.keys(PRODUCTS).join(', ')} are present in dist/`)
