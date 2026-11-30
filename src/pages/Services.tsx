import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SERVICES } from '../data/services'
import { PageHero, CtaBand } from '../components/ui/Bits'
import { Seo } from '../lib/Seo'

export default function Services() {
  return (
    <>
      <Seo path="/services" />
      <PageHero crumbs={[{ label: 'Services' }]} title="Seven services that cover the full life of a digital product"
        lead="Design, build, automate and support. One team looks after every stage, so nothing gets lost between vendors."
        actions={<Link to="/contact" className="btn btn-primary btn-lg">Let’s Talk <ArrowRight size={18} /></Link>} />
      <section className="sec light cut" style={{ ['--prev' as string]: 'var(--ink)' }} aria-labelledby="all-h">
        <div className="wrap">
          <div className="split-head"><h2 id="all-h">Choose where to start</h2><p>Each service has its own page with the problems we solve, how we work and the tools we use.</p></div>
          <div className="svc-list">
            {SERVICES.map((s) => (
              <article className="svc-row" key={s.slug}>
                <span className="ico"><s.icon size={22} strokeWidth={1.6} aria-hidden="true" /></span>
                <h3><Link to={`/services/${s.slug}`} className="tile-link">{s.title}</Link></h3>
                <p>{s.summary}</p>
                <span className="go" aria-hidden="true"><ArrowUpRight size={18} /></span>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand prev="var(--paper)" title="Not sure which service fits?" text="Describe the problem and we will suggest the lightest approach that works." />
    </>
  )
}
