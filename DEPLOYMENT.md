# Deployment (Vercel)

## One website, three parts
One repository and one deployment serve the whole Fyneer domain:

| Part | Folder | Address |
|---|---|---|
| Fyneer Technologies (main site) | `src/` | `/` |
| Water'O'Water product website | `products/water-o-water/` | `/products/water-o-water/` |
| FyneerFlow product website | `products/fyneerflow/` | `/products/fyneerflow/` |

Each product website is its own React + TypeScript app with its own branding, navigation, pages and styles. `npm run build` builds the main site, then both products into the same `dist/` folder, and merges all pages into one `sitemap.xml`. The Products menu, footer and Products page on the main site open the product websites with a normal page load; every product page has a "Fyneer Technologies" bar that links back.
Local work: `npm run dev` (main site), `npm run dev:wow`, `npm run dev:flow` (open `http://localhost:5173/products/water-o-water/` or `/products/fyneerflow/`).
Product settings (store links, login links, features, FAQ) are in `products/<name>/src/config/site.ts` and `src/data/content.ts`. Their READMEs' placeholder rules still apply: empty links show clear placeholders, never fake links.
Contact-form email still comes only from the main site's `/api/contact` function (see `BACKEND-SETUP.md`).

## Steps

The site is a static Vite build plus one TypeScript serverless function (`api/contact.ts`). No PHP and no Apache rules are used.

1. Push the project to GitHub/GitLab and import it in Vercel. Build command `npm run build`, output `dist` (already set in `vercel.json`).
2. Add the environment variables and domain steps in `BACKEND-SETUP.md`.
3. Open the preview URL and check every page, then `/contact` with a real send.
4. Switch the domain DNS to Vercel only after the preview is approved. Keep the old hosting untouched until then so you can roll back by pointing DNS back.
5. After launch, submit `https://fyneer.com/sitemap.xml` in Google Search Console.

Rollback: in Vercel > Deployments, promote the previous deployment, or point DNS back to the old host.

## Notes
- `vercel.json` carries the legacy URL 301 redirects (old WordPress paths), security headers and asset caching. Old `wp-admin`/`wp-json` paths now return a normal 404 (the previous 410 rule needed Apache).
- Unknown URLs show the branded 404 page with a 404 status (`dist/404.html`).
- Each page has a canonical URL with a trailing slash, so search engines use one address per page.
- Product copy and legal pages are drafts: the owner must confirm the product features, and a lawyer should review the legal pages.
- FyneerFlow is described from the FyneerFlow project files. Add store/product URLs in `src/data/products.ts` to show access buttons.
