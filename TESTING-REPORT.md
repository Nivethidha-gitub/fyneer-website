# Testing report: contact form (TypeScript, no PHP)

Run locally with the dev server serving `api/contact.ts` and a **mock** Resend/Twilio server (no real key was available here).

Passed:
- Wrong method 405; missing or foreign origin 403; invalid fields 422 with field messages; honeypot answered 200 and nothing sent.
- Valid message: one call to the email API with `to` support@fyneer.com, `reply_to` the visitor, and name, email, phone, service, message and page in the body. The API key stays server-side.
- Header injection (`\r\nBcc:`) is flattened to one line; HTML in the message is escaped in the HTML body.
- Provider error returns 502 and the form shows "The message could not be sent right now" and keeps every typed value. Network failure shows "We could not reach the server".
- Retry after failure reuses the same idempotency key; double-click sends one request; the next message gets a new key.
- Rate limit: the sixth request in an hour from one IP gets 429 (best effort per instance).
- WhatsApp/SMS alert request is built correctly (to +917200407409) against the mock.
- `npm run build` passes (typecheck of `src` and `api`, build, prerender).
- Project search finds no `.php` files and no PHP code.

Not tested (needs your accounts): real delivery through Resend to support@fyneer.com, the live Twilio alert, `vercel.json` redirects and headers on Vercel.
Do these on the preview deployment before switching DNS.

## Client feedback round (home page and product pages)
- Home: the "Operations" column of the technology table and the "Products we build and run ourselves" section are removed. The Products dropdown (Water'O'Water, FyneerFlow) and both product pages remain.
- FyneerFlow is a marketing page (hero, problems, five feature sections with sample-data screens, how it works, who it is for, request-a-demo CTA to /contact?topic=FyneerFlow). Water'O'Water gained a per-role benefits section.
- Checked at 1360, 820 and 390 px: no horizontal scroll, no console errors, production build passes.
- No `.php` files or PHP code in the project.
