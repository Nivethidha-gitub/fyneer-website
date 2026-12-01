import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { CtaBand, Head, PageHead } from '../components/Bits'
import { Fit } from '../components/Fit'
import { Dash } from '../components/Mocks'

export default function About() {
  return (
    <>
      <Seo path="/about" />
      <PageHead title="About FyneerFlow" lead="FyneerFlow is a finance and management platform for mosques. It keeps income, expenses, rents and member contributions in one set of clear records." />

      <section className="sec" aria-labelledby="is-h">
        <div className="wrap two">
          <div>
            <h2 id="is-h">What it is</h2>
            <p>FyneerFlow is a web app for the committee and a mobile app for recording on the go. Clerks record income and expenses. Mosque admins manage members, settings and deletion requests. Trustees read dashboards, reports and statements.</p>
            <p>Clear records honour the trust of those who give for the masjid.</p>
          </div>
          <div className="mockbox"><Fit w={560}><Dash theme="light" /></Fit></div>
        </div>
      </section>

      <section className="sec alt" aria-labelledby="prob-h">
        <div className="wrap">
          <Head id="prob-h" title="The problems it solves" text="Three everyday problems in mosque accounts." />
          <div className="cols3">
            <div className="rv-t"><h3>Records on paper</h3><p>Jumu’ah collections, Ramadan giving and expenses sit in registers and spreadsheets that are hard to total and easy to lose.</p></div>
            <div className="rv-t"><h3>Rents that slip by</h3><p>Rent from mosque property is tracked per property, so overdue rents are visible instead of remembered.</p></div>
            <div className="rv-t"><h3>Changes with no trail</h3><p>Corrections and deletions carry a reason and a status, so every change can be explained to the committee.</p></div>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="purpose-h">
        <div className="wrap two">
          <div>
            <h2 id="purpose-h">Our purpose</h2>
            <p>Help mosque committees keep honest, readable accounts without extra work. A trustee should be able to see where the money came from and where it went. A clerk should be able to record an entry in a minute.</p>
          </div>
          <div>
            <h2>How it makes things easier</h2>
            <ul className="ticks">
              <li>One place for income, expenses, rents and santha</li>
              <li>Budgets with a warning before an expense goes over</li>
              <li>Roles, so people only see and do what they should</li>
              <li>Statements ready for trustees, with the mosque letterhead</li>
            </ul>
            <p style={{ marginTop: 18 }}><Link to="/how-it-works" className="tlink">See how it works</Link></p>
          </div>
        </div>
      </section>

      <section className="sec alt" aria-labelledby="by-h">
        <div className="wrap narrow">
          <h2 id="by-h">Made by Fyneer Technologies</h2>
          <p>FyneerFlow is built and run by <a href="/">Fyneer Technologies</a>, a software company in Tamil Nadu, India that designs web and mobile applications.</p>
        </div>
      </section>
      <CtaBand title="Talk to us about your mosque" text="Request a demo, or log in if you already have an account." />
    </>
  )
}
