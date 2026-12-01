import { Link } from 'react-router-dom'
import { ArrowRight, CalendarCheck, LogIn } from 'lucide-react'
import { Seo } from '../components/Seo'
import { CtaBand, Head } from '../components/Bits'
import { Fit } from '../components/Fit'
import { Budget, Dash, Phone, Record, Reports } from '../components/Mocks'
import { FEATURES } from '../data/content'

const FLOW = [
  { t: 'Record', d: 'Clerks enter income and expenses as they happen, in categories.' },
  { t: 'Track', d: 'The dashboard and budgets show where the month stands.' },
  { t: 'Correct', d: 'Mistakes are fixed with a reason, so the history stays clear.' },
  { t: 'Report', d: 'Monthly and annual reports, and a PDF statement for trustees.' },
]

export default function Home() {
  return (
    <>
      <Seo path="/" />
      <section className="hero">
        <div className="hero-bg" aria-hidden="true"><span className="bub b1" /><span className="bub b2" /><span className="bub b3" /></div>
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="kicker">Mosque finance and management</p>
            <h1>Clear records for the masjid, from donation to statement</h1>
            <p className="lead">FyneerFlow helps mosque committees record income and expenses, track rents and santha, follow budgets and share statements the trustees can read, on the web and on a phone.</p>
            <div className="hero-btns">
              <Link to="/support" className="btn btn-primary btn-lg"><CalendarCheck size={20} /> Request a demo</Link>
              <Link to="/login" className="btn btn-outline btn-lg"><LogIn size={20} /> Login</Link>
            </div>
            <p className="hero-note">Clear records honour the trust of those who give for the masjid.</p>
          </div>
          <div className="hero-vis" aria-hidden="false">
            <div className="hv-web"><Fit w={560}><Dash theme="light" /></Fit></div>
            <div className="hv-phone"><Phone theme="dark" /></div>
          </div>
        </div>
        <svg className="wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40C240 80 480 0 720 36s480 44 720 4V80H0Z" /></svg>
      </section>

      <section className="sec" aria-labelledby="what-h">
        <div className="wrap two">
          <div className="rv-t">
            <h2 id="what-h">Mosque accounts should not depend on one notebook</h2>
            <p>Mosques run on the trust of the people who give. FyneerFlow replaces paper registers and scattered spreadsheets with one set of records for income, expenses, rents and member contributions.</p>
            <Link to="/about" className="tlink">About FyneerFlow <ArrowRight size={18} /></Link>
          </div>
          <ul className="ticks rv-t">
            <li>Donations, Jumu&rsquo;ah, Ramadan and Iftar, sadaqah box</li>
            <li>Rents tracked per property, overdue rents flagged</li>
            <li>Budgets that warn before an expense goes over</li>
            <li>Corrections and deletions that carry a reason</li>
            <li>Monthly and annual statements for trustees</li>
          </ul>
        </div>
      </section>

      <section className="sec alt" aria-labelledby="how-h">
        <div className="wrap">
          <Head id="how-h" title="How it works" text="From the first entry to the trustees’ statement." />
          <ol className="flow">
            {FLOW.map((f, i) => (<li key={f.t} className="rv-t"><small>Step {i + 1}</small><h3>{f.t}</h3><p>{f.d}</p></li>))}
          </ol>
          <p className="center-link"><Link to="/how-it-works" className="tlink">See the steps for each role <ArrowRight size={18} /></Link></p>
        </div>
      </section>

      <section className="sec" aria-labelledby="feat-h">
        <div className="wrap">
          <Head id="feat-h" title="What FyneerFlow does" text="Everything the committee needs, in one place." />
          <div className="cards">
            {[0, 5, 6, 8, 10, 12].map((i) => { const f = FEATURES[i]; return (
              <article key={f.title} className="card rv-t"><span className="card-ico"><f.icon size={22} /></span><h3>{f.title}</h3><p>{f.text}</p></article>
            ) })}
          </div>
          <p className="center-link"><Link to="/features" className="tlink">All features <ArrowRight size={18} /></Link></p>
        </div>
      </section>

      <section className="sec dark" aria-labelledby="see-h">
        <div className="wrap">
          <Head id="see-h" title="See the numbers clearly" text="Dashboards, budgets and reports, shown with sample data." />
          <div className="trio">
            <div className="rv-t"><div className="mockbox"><Fit w={460}><Budget theme="light" /></Fit></div><h3>Budget against actual</h3></div>
            <div className="rv-t"><div className="mockbox"><Fit w={460}><Record theme="light" /></Fit></div><h3>Record in a minute</h3></div>
            <div className="rv-t"><div className="mockbox"><Fit w={460}><Reports theme="light" /></Fit></div><h3>Reports and statements</h3></div>
          </div>
          <p className="fine">Screens shown are illustrations with sample data.</p>
        </div>
      </section>

      <CtaBand title="See FyneerFlow with your own mosque in mind" text="Tell us how your committee keeps its records today. We will show you how FyneerFlow would work for you." />
    </>
  )
}
