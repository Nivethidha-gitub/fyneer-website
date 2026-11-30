# Deployment (Vercel)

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
