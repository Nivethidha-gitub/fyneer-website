import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { getService, SERVICES } from '../data/services'
import { PageHero, CtaBand } from '../components/ui/Bits'
import { MockFor } from '../components/ui/Mock'
import { Seo } from '../lib/Seo'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { slug = '' } = useParams()
  const s = getService(slug)
  if (!s) return <NotFound />
  const others = SERVICES.filter((x) => x.slug !== s.slug)
  return (
    <>
      <Seo path={`/services/${s.slug}`} />
      <PageHero crumbs={[{ to: '/services', label: 'Services' }, { label: s.nav }]} title={s.headline} lead={s.summary}
        actions={<><Link to="/contact" className="btn btn-primary btn-lg">Let’s Talk <ArrowRight size={18} /></Link><Link to="/projects" className="btn btn-glass btn-lg">See our work</Link></>}>
        <div className="svc-vis" aria-hidden="true"><MockFor k={s.mock} /></div>
      </PageHero>

      <section className="sec white" aria-labelledby="intro-h">
        <div className="wrap lead-grid">
          <h2 id="intro-h">What {s.nav.toLowerCase()} means at Fyneer</h2>
          <div className="copy">{s.intro.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </section>

      <section className="sec light cut" style={{ ['--prev' as string]: '#fff' }} aria-labelledby="prob-h">
        <div className="wrap">
          <div className="split-head"><h2 id="prob-h">Problems we solve</h2><p>Typical situations that bring teams to us for this service.</p></div>
          <div className="cols3">{s.problems.map((p) => <div key={p.t}><h3>{p.t}</h3><p>{p.d}</p></div>)}</div>
        </div>
      </section>

      <section className="sec dark cut" style={{ ['--prev' as string]: 'var(--paper)' }} aria-labelledby="ap-h">
        <div className="wrap">
          <div className="split-head"><h2 id="ap-h">Our approach</h2><p>Four stages, each ending with something you can review.</p></div>
          <ol className="ap">{s.approach.map((a) => <li key={a.t}><h3>{a.t}</h3><p>{a.d}</p></li>)}</ol>
        </div>
      </section>

      <section className="sec white cut" style={{ ['--prev' as string]: 'var(--navy)' }} aria-labelledby="cap-h">
        <div className="wrap">
          <div className="split-head"><h2 id="cap-h">Key capabilities</h2></div>
          <div className="capg">{s.capabilities.map((c) => <div key={c.t}><h3>{c.t}</h3><p>{c.d}</p></div>)}</div>
        </div>
      </section>

      <section className="sec light cut cut-r" style={{ ['--prev' as string]: '#fff' }} aria-labelledby="tech-h">
        <div className="wrap tech-split">
          <h2 id="tech-h">Technologies we use</h2>
          <div className="techg">{s.tech.map((g) => (
            <div key={g.group}><h3>{g.group}</h3><div className="chips">{g.items.map((i) => <span key={i}>{i}</span>)}</div></div>
          ))}</div>
        </div>
      </section>

      <section className="sec dark cut" style={{ ['--prev' as string]: 'var(--paper)' }} aria-labelledby="ben-h">
        <div className="wrap">
          <div className="split-head"><h2 id="ben-h">What you gain</h2></div>
          <ul className="ben">{s.benefits.map((b) => <li key={b}><Check size={20} aria-hidden="true" />{b}</li>)}</ul>
        </div>
      </section>

      <section className="sec white cut" style={{ ['--prev' as string]: 'var(--navy)', paddingBottom: 72 }} aria-labelledby="oth-h">
        <div className="wrap">
          <div className="split-head"><h2 id="oth-h">Other services</h2></div>
          <div className="other-svc">{others.map((o) => <Link key={o.slug} to={`/services/${o.slug}`}>{o.title}<ArrowUpRight size={18} /></Link>)}</div>
        </div>
      </section>

      <CtaBand prev="#fff" title={s.ctaTitle} text="A short message is enough to start. We reply with questions and a suggested next step." />
    </>
  )
}
