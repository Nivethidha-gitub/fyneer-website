import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageHero, CtaBand } from '../components/ui/Bits'
import { Engineering } from '../sections/Engineering'
import { Why } from '../sections/Why'
import { SITE } from '../config/site'
import { Seo } from '../lib/Seo'

const VALUES = [
  ['Build with purpose', 'Every service solves a real business need. We avoid filler features and jargon.'],
  ['Say what we know', 'Clear estimates, honest trade-offs and plain language.'],
  ['Stay after launch', 'Monitoring, fixes and improvements continue once the system is live.'],
  ['Fit the solution to you', 'Custom technology shaped around your goals and your people.'],
]

export default function About() {
  return (
    <>
      <Seo path="/about" />
      <PageHero crumbs={[{ label: 'About' }]} title="A technology partner for businesses that want to move forward"
        lead="Fyneer Technologies builds and supports web, mobile and automation software for startups and established businesses."
        actions={<Link to="/contact" className="btn btn-primary btn-lg">Let’s Talk <ArrowRight size={18} /></Link>} />

      <section className="sec white cut" style={{ ['--prev' as string]: 'var(--ink)' }} aria-labelledby="who-h">
        <div className="wrap lead-grid">
          <h2 id="who-h">Who we are</h2>
          <div className="copy">
            <p>We help organisations simplify processes, cut costs and scale with custom applications, automation and dependable IT support. Our work covers websites and web apps, Android and iOS apps, progressive web apps, back-end systems, IT support and UiPath automation.</p>
            <p>We also build our own products, Water'O'Water and FyneerFlow, which keeps us close to the daily realities of running software.</p>
            <dl className="facts">
              <div><dt>Company</dt><dd>{SITE.legalName}</dd></div>
              <div><dt>Location</dt><dd>Mangadu, Sriperumbudur, Kanchipuram, Tamil Nadu, India</dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
              <div><dt>Phone</dt><dd><a href={SITE.phoneHref}>{SITE.phone}</a></dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="sec light cut" style={{ ['--prev' as string]: '#fff' }} aria-labelledby="val-h">
        <div className="wrap">
          <div className="split-head"><h2 id="val-h">How we work</h2><p>Four habits that shape every project.</p></div>
          <div className="val-grid">{VALUES.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>

      <Engineering />
      <Why />
      <CtaBand prev="var(--paper)" title="Let’s build something useful" text="Tell us what you are working on." />
    </>
  )
}
