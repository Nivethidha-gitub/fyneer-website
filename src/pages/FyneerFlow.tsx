import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Fit } from '../lib'
import { FlowDash, FlowPhone, FlowBudget, FlowRecord, FlowSantha, FlowReports } from '../components/ProductMocks'
import { PageHero, CtaBand } from '../components/ui/Bits'
import { getProduct } from '../data/products'
import { Seo } from '../lib/Seo'

const P = getProduct('fyneerflow')!
const DEMO = '/contact?topic=FyneerFlow'

type Row = { id: string; t: string; d: string; pts: string[]; vis: JSX.Element; w: number }
const ROWS: Row[] = [
  { id: 'dash', t: 'See the whole month at a glance', d: 'The dashboard shows what came in, what went out and what is left, so the committee does not wait for a month-end spreadsheet.', pts: ['Income, expenses and net balance (surplus or deficit)', 'Rents overdue, flagged for follow-up', 'Budget against actual, and recent activity', 'Income and expenses by category, with a six-month trend'], vis: <FlowDash theme="light" />, w: 560 },
  { id: 'record', t: 'Record every rupee as it happens', d: 'Income and expenses are entered once, in categories your mosque already uses, from the web or from a phone.', pts: ['Jumu\u2019ah, Ramadan and Iftar, sadaqah box and donations', 'Electricity, water, bills and staff payments', 'Corrections carry a reason, and deletions are requested and reviewed', 'Each entry keeps its notes and status'], vis: <FlowRecord theme="light" />, w: 460 },
  { id: 'budget', t: 'Stay inside the budget', d: 'Set a monthly budget for each category. When an expense would go over, FyneerFlow says so before it is saved.', pts: ['Monthly budgets and revisions', 'A hint shows how much of the budget is used as you type', 'An over-budget warning asks you to confirm'], vis: <FlowBudget theme="light" />, w: 460 },
  { id: 'santha', t: 'Know who has paid and which rents are due', d: 'Keep the list of regular santha contributors and the rents from mosque properties, with paid and unpaid shown clearly.', pts: ['Santha payers, with an unpaid count for the month', 'Properties, tenants and rent due', 'Overdue rents appear on the dashboard'], vis: <FlowSantha theme="light" />, w: 460 },
  { id: 'reports', t: 'Statements the trustees can read', d: 'Choose a report, pick the month or year, and share a clean statement. The mosque letterhead is printed on it.', pts: ['Monthly and annual income and expense reports', 'A monthly statement as a PDF for trustees', 'Mosque name, address, registration numbers and Tamil letterhead'], vis: <FlowReports theme="light" />, w: 460 },
]

const STEPS = [
  { t: 'Set up your mosque', d: 'Add the mosque details, invite committee members and give each a role.' },
  { t: 'Record', d: 'Enter income, expenses, rents and santha as they happen, on the web or phone.' },
  { t: 'Review', d: 'Watch the dashboard and budgets. Fix mistakes with a correction and a reason.' },
  { t: 'Report', d: 'Share monthly and annual statements with the committee and trustees.' },
]

const USERS = [
  { t: 'Treasurers and clerks', d: 'Record entries quickly, with categories, notes and budget hints that prevent mistakes.' },
  { t: 'Committee and trustees', d: 'See the numbers and the reasons behind every correction, and download statements.' },
  { t: 'Mosques with rental property', d: 'Track rent per property and see overdue rents without chasing paper registers.' },
  { t: 'Area and district bodies', d: 'Roll up many mosques by state, district or mosque, with area statements.' },
]

export default function FyneerFlow() {
  return (
    <>
      <Seo path="/products/fyneerflow" />
      <PageHero crumbs={[{ to: '/products', label: 'Products' }, { label: P.name }]} title="Mosque accounts everyone can trust"
        lead={`${P.name} helps mosque committees record donations, rents and expenses, follow the budget and share clear statements. Clear records honour the trust of those who give for the masjid.`}
        actions={<><Link to={DEMO} className="btn btn-primary btn-lg">Request a demo <ArrowRight size={18} /></Link><a href="#features" className="btn btn-glass btn-lg">See what is inside</a></>}>
        <div className="fl-hero" aria-hidden="false">
          <Fit w={560}><FlowDash theme="dark" /></Fit>
        </div>
      </PageHero>

      <section className="sec white" aria-label="Highlights">
        <div className="wrap ffband">
          <div><b>One set of records</b><span>Income, expenses, rents and santha together.</span></div>
          <div><b>Budgets that warn you</b><span>Know before an expense goes over.</span></div>
          <div><b>Statements for trustees</b><span>Monthly and annual reports, with PDF.</span></div>
          <div><b>Web and mobile</b><span>For the committee room and for recording on the go.</span></div>
        </div>
      </section>

      <section className="sec light cut" style={{ ['--prev' as string]: '#fff' }} aria-labelledby="help-h">
        <div className="wrap">
          <div className="split-head"><h2 id="help-h">Mosque accounts should not depend on one notebook</h2><p>Three problems FyneerFlow is built to remove.</p></div>
          <div className="cols3">
            <div><h3>Records on paper</h3><p>Jumu&rsquo;ah collections, Ramadan giving and expenses sit in registers and spreadsheets that are hard to total and easy to lose.</p></div>
            <div><h3>Rents that slip by</h3><p>Rent from mosque property is tracked per property, so overdue rents are visible instead of remembered.</p></div>
            <div><h3>Changes with no trail</h3><p>Corrections and deletions carry a reason and a status, so every change can be explained to the committee.</p></div>
          </div>
        </div>
      </section>

      <section className="sec white cut" style={{ ['--prev' as string]: 'var(--paper)' }} id="features" aria-labelledby="feat-h">
        <div className="wrap">
          <div className="split-head"><h2 id="feat-h">Everything the committee needs, in one place</h2><p>What FyneerFlow does, shown with sample data.</p></div>
          {ROWS.map((r, i) => (
            <div key={r.id} className={`ffrow${i % 2 ? ' flip' : ''}`}>
              <div className="ffrow-copy">
                <h3>{r.t}</h3>
                <p>{r.d}</p>
                <ul>{r.pts.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div className="ffrow-vis" aria-hidden="false"><Fit w={r.w}>{r.vis}</Fit></div>
            </div>
          ))}
          <p className="fine" style={{ color: 'var(--mut-l)' }}>Screens shown are illustrations with sample data.</p>
        </div>
      </section>

      <section className="sec dark cut" style={{ ['--prev' as string]: '#fff' }} aria-labelledby="how-h">
        <div className="wrap">
          <div className="split-head"><h2 id="how-h">How FyneerFlow works</h2><p>From the first entry to the trustees&rsquo; statement.</p></div>
          <ol className="ff-steps">{STEPS.map((s) => <li key={s.t}><h3>{s.t}</h3><p>{s.d}</p></li>)}</ol>
        </div>
      </section>

      <section className="sec light cut cut-r" style={{ ['--prev' as string]: 'var(--navy)' }} aria-labelledby="who-h">
        <div className="wrap">
          <div className="split-head"><h2 id="who-h">Who it is for</h2><p>Each person sees the screens and actions their role allows.</p></div>
          <div className="capg">
            {USERS.map((u) => <div key={u.t}><h3>{u.t}</h3><p>{u.d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="sec white cut" style={{ ['--prev' as string]: 'var(--paper)' }} aria-labelledby="more-h">
        <div className="wrap">
          <div className="split-head"><h2 id="more-h">On the web and on a phone</h2><p>Committee members work on the web app. Recording on the go uses the mobile app.</p></div>
          <div className="mock-row">
            <div className="rp"><Fit w={220}><FlowPhone theme="light" /></Fit></div>
            <div className="copy" style={{ flex: '1 1 320px', maxWidth: 520, color: 'var(--mut-l)', fontSize: '1.08rem', display: 'grid', gap: 14 }}>
              <p>Invite members and give each a role, so people only see and do what their role allows.</p>
              <p>Mosques in the same area can be viewed together, with roll-ups and area statements for state and district bodies.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand prev="#fff" title="See FyneerFlow with your own mosque in mind" text="Tell us how your committee keeps its records today. We will show you how FyneerFlow would work for you." label="Request a demo" to={DEMO} />
    </>
  )
}
