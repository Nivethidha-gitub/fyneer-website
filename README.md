# Fyneer Technologies website

React 18 + TypeScript + Vite + Tailwind CSS v4 + React Router + Framer Motion + Lucide.
Static production build; no Node server is needed to run it.

## Commands
```
npm install
npm run dev        # local development, http://localhost:5173
npm run build      # type-check, build, then prerender per-route HTML, sitemap, robots, 404.html -> dist/
npm run preview    # serve dist locally
```

## Where things live
| Path | Purpose |
|---|---|
| `src/config/site.ts` | Company name, address, email, phone, social links, form endpoint. Edit here once. |
| `src/data/services.ts` | Copy for the seven service pages |
| `src/data/products.ts` | Product summaries. Fill `links.android / ios / web` only with real, verified URLs; buttons appear automatically. |
| `src/data/seo.ts` | Title and description for every route (also used for the sitemap and prerendered HTML) |
| `src/pages/` | One file per route |
| `src/components/` | Layout (header, footer), UI bits, illustrative mockups, contact form |
| `src/styles.css`, `src/index.css` | Design system and Tailwind theme tokens |
| `public/` | Copied as-is to `dist/`: favicon, og-image, robots |
| `api/` | `contact.ts`: TypeScript serverless function that emails enquiries (see `BACKEND-SETUP.md`) |
| `vercel.json` | Redirects and headers for Vercel hosting |
| `scripts/postbuild.mjs` | Writes `dist/<route>/index.html`, `404.html`, `sitemap.xml`, `robots.txt` |

## Adding a route
1. Create the page in `src/pages`, add a `<Route>` in `src/App.tsx`.
2. Add an entry to `src/data/seo.ts` (it drives titles, canonical URL, sitemap and prerendering).
3. `npm run build`.

## Theme
The main site is light-first and blue-led: white and pale-blue sections, a bright hero, a white header. The engineering band, the call-to-action band and the footer stay deep navy. The two product sites keep their own palettes.
