import { useId, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, Check, AlertTriangle, Loader2 } from 'lucide-react'
import { SITE } from '../config/site'
import { SERVICES } from '../data/services'
import { PRODUCTS } from '../data/products'

type Values = { name: string; email: string; phone: string; topic: string; message: string; website: string }
type Errors = Partial<Record<keyof Values, string>>
type Status = 'idle' | 'sending' | 'success' | 'error'

const EMPTY: Values = { name: '', email: '', phone: '', topic: '', message: '', website: '' }
const TOPICS = [...SERVICES.map((s) => s.title), ...PRODUCTS.map((p) => p.name), 'Something else']

function newRequestId(): string {
  try { return crypto.randomUUID() } catch { return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}` }
}

export function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!v.email.trim()) e.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address, like name@company.com.'
  if (v.phone.trim() && !/^[+()\d\s-]{7,20}$/.test(v.phone.trim())) e.phone = 'Use digits, spaces and + only, for example +91 98765 43210.'
  if (!v.topic) e.topic = 'Choose what you need help with.'
  if (v.message.trim().length < 10) e.message = 'Tell us a little more. Ten characters or more.'
  else if (v.message.length > 3000) e.message = 'Keep the message under 3,000 characters.'
  return e
}

export function ContactForm({ defaultTopic = '' }: { defaultTopic?: string }) {
  const uid = useId()
  const [v, setV] = useState<Values>({ ...EMPTY, topic: defaultTopic })
  const [err, setErr] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [detail, setDetail] = useState('')
  const summary = useRef<HTMLDivElement>(null)
  const inFlight = useRef(false)
  // One id per message. A retry after a failure reuses it, so the server can ignore a duplicate.
  const requestId = useRef(newRequestId())
  const id = (k: string) => `${uid}-${k}`

  const set = (k: keyof Values, val: string) => {
    const next = { ...v, [k]: val }
    setV(next)
    if (touched[k]) setErr(validate(next))
  }
  const blur = (k: keyof Values) => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErr(validate(v))
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    const found = validate(v)
    setErr(found)
    setTouched({ name: true, email: true, phone: true, topic: true, message: true })
    setSubmitted(true)
    if (Object.keys(found).length) {
      window.setTimeout(() => summary.current?.focus(), 0)
      return
    }
    if (inFlight.current) return
    inFlight.current = true
    setStatus('sending')
    setDetail('')
    try {
      const res = await fetch(SITE.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...v, requestId: requestId.current, page: window.location.pathname }),
      })
      let body: { ok?: boolean; error?: string } = {}
      try { body = await res.json() } catch { /* non-JSON response */ }
      if (res.ok && body.ok === true) {
        setStatus('success')
        setV(EMPTY)
        setTouched({})
        setSubmitted(false)
        requestId.current = newRequestId()
      } else {
        setDetail(body.error || (res.status === 429 ? 'Too many requests. Please wait a few minutes and try again.' : 'The message could not be sent.'))
        setStatus('error')
      }
    } catch {
      setDetail('We could not reach the server. Check your connection and try again.')
      setStatus('error')
    } finally {
      inFlight.current = false
    }
  }

  if (status === 'success') {
    return (
      <div className="form form-done" role="status">
        <span className="done-ico"><Check size={22} /></span>
        <h3>Message sent</h3>
        <p>Thank you. We have received your message and will reply to the email address you gave.</p>
        <button type="button" className="btn btn-primary" onClick={() => setStatus('idle')}>Send another message</button>
      </div>
    )
  }

  // Only fields the person has visited (or all, after a submit attempt) show errors, so the layout does not jump while typing.
  const shown: Errors = {}
  for (const k of Object.keys(err) as (keyof Values)[]) if (touched[k]) shown[k] = err[k]
  const keys = Object.keys(shown) as (keyof Values)[]
  const field = (k: keyof Values) => ({
    id: id(k), name: k, value: v[k],
    'aria-invalid': shown[k] ? (true as const) : undefined,
    'aria-describedby': shown[k] ? id(`${k}-e`) : undefined,
    onBlur: () => blur(k),
  })
  const Err = ({ k }: { k: keyof Values }) => (shown[k] ? <span className="ferr" id={id(`${k}-e`)}>{shown[k]}</span> : null)

  return (
    <form className="form" onSubmit={submit} noValidate aria-label="Contact form">
      {keys.length > 0 && submitted && (
        <div className="form-summary" ref={summary} tabIndex={-1} role="alert">
          <b>Fix {keys.length === 1 ? 'this field' : `these ${keys.length} fields`} to send your message</b>
          <ul>{keys.map((k) => <li key={k}><a href={`#${id(k)}`}>{err[k]}</a></li>)}</ul>
        </div>
      )}
      {status === 'error' && (
        <div className="form-fail" role="alert">
          <AlertTriangle size={18} aria-hidden="true" />
          <div>
            <b>{detail}</b>
            <p>Your message is still here. Try again, or email us directly at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
          </div>
        </div>
      )}
      <div className="f2">
        <label htmlFor={id('name')}>Full name<input {...field('name')} autoComplete="name" onChange={(e) => set('name', e.target.value)} /><Err k="name" /></label>
        <label htmlFor={id('email')}>Email<input {...field('email')} type="email" autoComplete="email" inputMode="email" onChange={(e) => set('email', e.target.value)} /><Err k="email" /></label>
      </div>
      <div className="f2">
        <label htmlFor={id('phone')}><span>Phone <span className="opt">(optional)</span></span><input {...field('phone')} type="tel" autoComplete="tel" inputMode="tel" onChange={(e) => set('phone', e.target.value)} /><Err k="phone" /></label>
        <label htmlFor={id('topic')}>What do you need?
          <select {...field('topic')} onChange={(e) => set('topic', e.target.value)}>
            <option value="" disabled>Choose one</option>
            {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <Err k="topic" />
        </label>
      </div>
      <label htmlFor={id('message')}>Message<textarea {...field('message')} rows={5} onChange={(e) => set('message', e.target.value)} /><Err k="message" /></label>
      {/* Honeypot: hidden from people, filled by bots */}
      <div className="hp" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" name="website" value={v.website} onChange={(e) => set('website', e.target.value)} /></label></div>
      <button className="btn btn-primary btn-lg" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? (<><Loader2 size={18} className="spin" /> Sending</>) : (<>Send message <ArrowRight size={18} /></>)}
      </button>
      <small className="form-note">We use your details only to reply to this message. See our privacy policy.</small>
    </form>
  )
}
