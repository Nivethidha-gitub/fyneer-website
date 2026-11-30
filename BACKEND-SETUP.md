# Contact form setup (TypeScript, no PHP)

The form posts to `/api/contact`, a TypeScript serverless function in `api/contact.ts`. It sends the enquiry to
support@fyneer.com through [Resend](https://resend.com). The visitor's address is set as Reply-To. The browser never sees a key.

## Hosting requirement
Apache/cPanel shared hosting cannot run this function. Host the site on **Vercel** (free plan is enough). The repo is ready:
`vercel.json` holds the redirects and headers, and `api/contact.ts` is deployed automatically as a function.
(Netlify or Cloudflare Pages also work, but `api/contact.ts` would need a small wrapper for their function format.)

## Environment variables
Set these in Vercel > Project > Settings > Environment Variables (Production), then redeploy.

| Name | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | yes | Resend API key (Resend > API Keys, "Sending access") |
| `CONTACT_FROM` | yes | Sender, e.g. `Fyneer Website <noreply@fyneer.com>`. The domain must be verified in Resend |
| `CONTACT_TO` | no | Recipient. Defaults to `support@fyneer.com` |
| `ALLOWED_ORIGINS` | no | Extra allowed origins, comma separated. Requests from the site's own address (fyneer.com, www, Vercel preview URLs, localhost) are always allowed |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM`, `NOTIFY_TO`, `NOTIFY_CHANNEL` | no | Optional SMS or WhatsApp alert to +91 7200407409 (see below). Off unless all five are set |

`.env.example` lists the same names. For local work copy it to `.env.local` (git-ignored) and run `npm run dev`; the dev server serves the same function.

## Steps
1. Create a Resend account. Add the domain `fyneer.com` and add the DNS records Resend shows (SPF, DKIM) at your domain DNS. Wait until it says Verified.
2. Create an API key.
3. Push this project to a Git repository and import it in Vercel (framework Vite; the build settings come from `vercel.json`).
4. Add the environment variables above and redeploy.
5. Add the domain `fyneer.com` in Vercel > Domains and follow the DNS instructions. Set `www.fyneer.com` to redirect to `fyneer.com` there.
6. **Test**: open /contact, send a real message, and confirm it arrives at support@fyneer.com with Reply-To set to the sender. Check Vercel > Logs if it fails.

## How it behaves
- Success is shown only after Resend accepts the message. Otherwise the form shows an error and keeps what was typed.
- Each message carries a request id used as Resend's idempotency key, so a retry cannot deliver the enquiry twice. The button is also locked while sending.
- Checks: allowed origin, hidden honeypot field, field validation, control-character cleaning, 5 messages per hour per IP (best effort per instance; use a shared store such as Upstash for a hard limit).

## Optional phone alert (SMS or WhatsApp)
Email stays the main route. If you want a short alert on +91 7200407409, create a Twilio account and set the five `TWILIO_*`/`NOTIFY_*` variables
(`NOTIFY_CHANNEL` = `sms` or `whatsapp`; WhatsApp needs an approved Twilio WhatsApp sender, and the recipient must have joined the sandbox or messaged within 24 hours).
It is sent only after the email succeeds, and a failure is logged without affecting the visitor. **This part has not been tested against Twilio**; test it once configured.

## LinkedIn
Add the official company profile URL to `SITE.links.linkedin` in `src/config/site.ts`. It then appears in the footer and on the contact page.
