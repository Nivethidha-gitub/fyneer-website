import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export function PageHead({ title, lead, children }: { title: string; lead: string; children?: ReactNode }) {
  return (
    <section className="phead">
      <div className="wrap">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
    </section>
  )
}

export function Head({ id, title, text, center }: { id: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={`head${center ? ' center' : ''}`}>
      <h2 id={id}>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

export function CtaBand({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <section className="cta" aria-labelledby="cta-h">
      <div className="wrap cta-in">
        <div><h2 id="cta-h">{title}</h2><p>{text}</p></div>
        <div className="cta-btns">
          {children ?? (<>
            <Link to="/download" className="btn btn-light btn-lg">Download the app <ArrowRight size={18} /></Link>
            <Link to="/login" className="btn btn-outline-light btn-lg">Login / Get started</Link>
          </>)}
        </div>
      </div>
    </section>
  )
}
