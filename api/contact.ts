/**
 * Fyneer contact form endpoint (TypeScript serverless function, Vercel Node runtime).
 *
 * POST /api/contact  { name, email, phone?, topic, message, website?, requestId?, page? }
 *  - validates and cleans the input
 *  - emails it to CONTACT_TO (default support@fyneer.com) through the Resend API, Reply-To = the visitor
 *  - answers { ok: true } ONLY after Resend has accepted the message
 *  - optionally sends a short SMS or WhatsApp alert through Twilio (off unless configured)
 *
 * Secrets come from environment variables only. See BACKEND-SETUP.md.
 */

// Minimal request/response shapes (the Vercel Node runtime provides these), so no extra dependency is needed.
interface Req {
  method?: string
  headers: Record<string, string | string[] | undefined>
  body?: unknown
  socket?: { remoteAddress?: string }
}
interface Res {
  status(code: number): Res
  setHeader(name: string, value: string): Res
  json(body: unknown): void
  end(): void
}

type Reply = { status: number; body: { ok: boolean; error?: string; fields?: Record<string, string> } }

const env = (k: string): string => (process.env[k] ?? '').trim()

const TO = () => env('CONTACT_TO') || 'support@fyneer.com'
const RESEND_URL = () => env('MAIL_API_BASE_URL') || 'https://api.resend.com'
const TWILIO_URL = () => env('SMS_API_BASE_URL') || 'https://api.twilio.com'
const DEFAULT_ORIGINS = ['https://fyneer.com', 'https://www.fyneer.com']

const MAX = { name: 120, email: 254, phone: 20, topic: 120, message: 3000, page: 200, requestId: 64 }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+()\d\s-]{7,20}$/
const ID_RE = /^[A-Za-z0-9_-]{8,64}$/

// Control characters other than tab and newline are removed before anything is used.
const clean = (v: unknown, max: number): string =>
  (typeof v === 'string' ? v : '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max)
const oneLine = (s: string): string => s.replace(/[\r\n]+/g, ' ').trim()
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Best-effort limit per server instance. Serverless instances do not share memory, so this slows
// down simple abuse only. Add a shared store (e.g. Upstash Redis) if you need a hard limit.
const hits = new Map<string, number[]>()
const WINDOW_MS = 60 * 60 * 1000
const MAX_HITS = 5
function limited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_HITS) { hits.set(ip, recent); return true }
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k)
  return false
}

function hostOf(url: string): string {
  try { return new URL(url).host.toLowerCase() } catch { return '' }
}

/**
 * Accept only browser requests that come from this site itself: the page's origin must match the host the request was
 * sent to (works on fyneer.com, www, preview URLs, localhost and any custom domain), or be listed in ALLOWED_ORIGINS.
 * A form on another website cannot pass this.
 */
function originAllowed(req: Req): boolean {
  const origin = String(req.headers.origin ?? '')
  const referer = String(req.headers.referer ?? '')
  const from = origin || referer
  if (!from) return false
  const allowed = [...DEFAULT_ORIGINS, ...env('ALLOWED_ORIGINS').split(',').map((s) => s.trim()).filter(Boolean)].map(hostOf)
  const sender = hostOf(from)
  if (!sender) return false
  const myHost = String(req.headers['x-forwarded-host'] ?? req.headers.host ?? '').split(',')[0].trim().toLowerCase()
  return allowed.includes(sender) || (myHost !== '' && sender === myHost)
}

export interface Enquiry { name: string; email: string; phone: string; topic: string; message: string; page: string; requestId: string }

export function parseEnquiry(raw: unknown): { enquiry?: Enquiry; fields?: Record<string, string> } {
  const b = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const e: Enquiry = {
    name: oneLine(clean(b.name, MAX.name)),
    email: oneLine(clean(b.email, MAX.email)),
    phone: oneLine(clean(b.phone, MAX.phone)),
    topic: oneLine(clean(b.topic, MAX.topic)),
    message: clean(b.message, MAX.message + 1),
    page: oneLine(clean(b.page, MAX.page)),
    requestId: clean(b.requestId, MAX.requestId),
  }
  const f: Record<string, string> = {}
  if (e.name.length < 2) f.name = 'Enter your name.'
  if (!EMAIL_RE.test(e.email)) f.email = 'Enter a valid email address.'
  if (e.phone && !PHONE_RE.test(e.phone)) f.phone = 'Enter a valid phone number.'
  if (!e.topic) f.topic = 'Choose what you need help with.'
  if (e.message.length < 10) f.message = 'Tell us a little more.'
  else if (e.message.length > MAX.message) f.message = 'Keep the message under 3,000 characters.'
  if (!ID_RE.test(e.requestId)) e.requestId = ''
  return Object.keys(f).length ? { fields: f } : { enquiry: e }
}

async function postJson(url: string, init: RequestInit, ms = 10000): Promise<Response> {
  const ctl = new AbortController()
  const timer = setTimeout(() => ctl.abort(), ms)
  try { return await fetch(url, { ...init, signal: ctl.signal }) } finally { clearTimeout(timer) }
}

export async function sendEmail(e: Enquiry): Promise<{ ok: true } | { ok: false; config: boolean; detail: string }> {
  const key = env('RESEND_API_KEY')
  const from = env('CONTACT_FROM')
  if (!key || !from) return { ok: false, config: true, detail: 'RESEND_API_KEY or CONTACT_FROM is not set' }

  const rows: [string, string][] = [
    ['Name', e.name], ['Email', e.email], ['Phone', e.phone || 'Not given'], ['Service', e.topic], ['Sent from', e.page || 'Not given'],
  ]
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nMessage:\n${e.message}\n`
  const html =
    `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join('')}</table>` +
    `<p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${esc(e.message)}</p>`

  const headers: Record<string, string> = { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }
  // Resend ignores a repeat of the same key, so a retry after a lost answer cannot send the enquiry twice.
  if (e.requestId) headers['Idempotency-Key'] = `fyneer-contact-${e.requestId}`

  try {
    const res = await postJson(`${RESEND_URL()}/emails`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ from, to: [TO()], reply_to: e.email, subject: `New enquiry: ${e.topic} (${e.name})`.slice(0, 200), text, html }),
    })
    if (res.ok) return { ok: true }
    return { ok: false, config: res.status === 401 || res.status === 403, detail: `Resend ${res.status}: ${(await res.text()).slice(0, 300)}` }
  } catch (err) {
    return { ok: false, config: false, detail: `Resend request failed: ${err instanceof Error ? err.message : String(err)}` }
  }
}

/** Optional alert to +91 7200407409 (or NOTIFY_TO) by SMS or WhatsApp through Twilio. Never blocks or fails the enquiry. */
export async function notifyPhone(e: Enquiry): Promise<void> {
  const sid = env('TWILIO_ACCOUNT_SID'), token = env('TWILIO_AUTH_TOKEN'), from = env('TWILIO_FROM'), to = env('NOTIFY_TO')
  if (!sid || !token || !from || !to) return
  const wa = env('NOTIFY_CHANNEL').toLowerCase() === 'whatsapp'
  const addr = (n: string) => (wa ? `whatsapp:${n.replace(/^whatsapp:/, '')}` : n.replace(/^whatsapp:/, ''))
  const body = `Fyneer enquiry from ${e.name} (${e.topic}). Email: ${e.email}${e.phone ? `, phone: ${e.phone}` : ''}. Full message sent to ${TO()}.`
  try {
    const res = await postJson(`${TWILIO_URL()}/2010-04-01/Accounts/${sid}/Messages.json`, {
      method: 'POST',
      headers: { Authorization: `Basic ${Buffer.from(`${sid}:${token}`).toString('base64')}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ From: addr(from), To: addr(to), Body: body.slice(0, 600) }).toString(),
    })
    if (!res.ok) console.error(`[contact] phone alert failed: Twilio ${res.status}`)
  } catch (err) {
    console.error('[contact] phone alert failed:', err instanceof Error ? err.message : err)
  }
}

export async function handle(req: Req): Promise<Reply> {
  if (req.method !== 'POST') return { status: 405, body: { ok: false, error: 'Method not allowed.' } }
  if (!originAllowed(req)) return { status: 403, body: { ok: false, error: 'This request was not accepted.' } }

  let raw: unknown = req.body
  if (typeof raw === 'string') { try { raw = JSON.parse(raw) } catch { raw = null } }
  if (!raw || typeof raw !== 'object') return { status: 400, body: { ok: false, error: 'The message could not be read. Please try again.' } }

  // Honeypot: real visitors never fill this. Answer normally so bots learn nothing, and send nothing.
  if (clean((raw as Record<string, unknown>).website, 200)) return { status: 200, body: { ok: true } }

  const fwd = String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim()
  if (limited(fwd || req.socket?.remoteAddress || 'unknown')) {
    return { status: 429, body: { ok: false, error: 'Too many messages from this connection. Please wait a while and try again.' } }
  }

  const parsed = parseEnquiry(raw)
  if (!parsed.enquiry) return { status: 422, body: { ok: false, error: 'Please check the highlighted details and try again.', fields: parsed.fields } }

  const sent = await sendEmail(parsed.enquiry)
  if (!sent.ok) {
    console.error(`[contact] email not sent: ${sent.detail}`)
    return {
      status: sent.config ? 503 : 502,
      body: { ok: false, error: sent.config ? 'Our message service is not available right now.' : 'The message could not be sent right now.' },
    }
  }
  await notifyPhone(parsed.enquiry)
  return { status: 200, body: { ok: true } }
}

export default async function handler(req: Req, res: Res): Promise<void> {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  if (req.method === 'OPTIONS') { res.setHeader('Allow', 'POST'); res.status(204).end(); return }
  try {
    const r = await handle(req)
    res.status(r.status).json(r.body)
  } catch (err) {
    console.error('[contact] unexpected error:', err)
    res.status(500).json({ ok: false, error: 'The message could not be sent right now.' })
  }
}
