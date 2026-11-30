import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'

export function PageHero({ crumbs, title, lead, children, actions }: { crumbs: { to?: string; label: string }[]; title: string; lead: string; children?: ReactNode; actions?: ReactNode }) {
  return (
    <section className="phero">
      <div className="hero-bg" aria-hidden="true"><div className="hero-floor" /><div className="hero-grain" /></div>
      <div className={`wrap phero-in${children ? ' has-vis' : ''}`}>
        <div className="phero-copy">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link to="/">Home</Link></li>
              {crumbs.map((c, i) => (
                <li key={c.label}>
                  <ChevronRight size={14} aria-hidden="true" />
                  {c.to && i < crumbs.length - 1 ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <h1>{title}</h1>
          <p className="phero-lead">{lead}</p>
          {actions && <div className="hero-cta">{actions}</div>}
        </div>
        {children && <div className="phero-vis">{children}</div>}
      </div>
    </section>
  )
}

export function SectionHead({ id, title, text }: { id: string; title: string; text?: string }) {
  return (
    <div className="split-head">
      <h2 id={id}>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

export function CtaBand({ title, text, label = 'Let’s Talk', to = '/contact', prev = 'var(--paper)' }: { title: string; text: string; label?: string; to?: string; prev?: string }) {
  return (
    <section className="sec dark cut ctaband" style={{ ['--prev' as string]: prev }} aria-labelledby="cta-h">
      <div className="contact-glow" aria-hidden="true" />
      <div className="wrap ctaband-in">
        <div>
          <h2 id="cta-h">{title}</h2>
          <p>{text}</p>
        </div>
        <Link to={to} className="btn btn-primary btn-lg">{label} <ArrowRight size={18} /></Link>
      </div>
    </section>
  )
}
