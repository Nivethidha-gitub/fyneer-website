import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageHero, CtaBand } from '../components/ui/Bits'
import { ConsoleMock, FlowMock, MonitorMock, PhoneMock, PwaMock, ApiMock } from '../components/Mockups'
import { Fit } from '../lib'
import { Seo } from '../lib/Seo'

const Badge = () => <span className="badge">Illustrative concept</span>
const Tags = ({ t }: { t: string[] }) => <div className="tags">{t.map((x) => <span key={x}>{x}</span>)}</div>

const ITEMS = [
  { t: 'Operations command center', d: 'One workspace for orders, approvals and daily throughput, so a manager sees the whole day at a glance.', pts: ['Live order and automation status', 'Role-based access for each team'], tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'], vis: <Fit w={720}><ConsoleMock theme="light" /></Fit> },
  { t: 'Delivery tracking app', d: 'A mobile app for drivers with a daily route list, status updates and proof of completion.', pts: ['Daily list of stops', 'One-tap status updates'], tags: ['Flutter', 'REST API', 'Push notifications'], vis: <div style={{ width: '46%', margin: '0 auto' }}><Fit w={220}><PhoneMock theme="light" /></Fit></div> },
  { t: 'Field service PWA', d: 'An installable app for site teams that keeps working with no signal and syncs when a connection returns.', pts: ['Offline forms and checklists', 'Automatic sync'], tags: ['PWA', 'IndexedDB', 'REST API'], vis: <Fit w={330}><PwaMock theme="light" /></Fit> },
  { t: 'Invoice automation', d: 'A UiPath workflow that reads, checks and posts supplier invoices into an accounting system without manual entry.', pts: ['Document extraction', 'Exceptions routed to a person'], tags: ['UiPath', 'Document processing'], vis: <Fit w={480}><FlowMock theme="light" /></Fit> },
  { t: 'Integration layer', d: 'A documented API that keeps a website, mobile app and back-office system working from the same data.', pts: ['Versioned endpoints', 'Automated tests'], tags: ['Node.js', 'Laravel', 'MySQL'], vis: <Fit w={420}><ApiMock /></Fit> },
  { t: 'Uptime monitoring view', d: 'A status view that shows the health of sites and servers and raises alerts before users notice.', pts: ['Uptime and response checks', 'Alert routing'], tags: ['Linux', 'Monitoring', 'Backups'], vis: <Fit w={360}><MonitorMock theme="light" /></Fit> },
]

export default function Projects() {
  return (
    <>
      <Seo path="/projects" />
      <PageHero crumbs={[{ label: 'Projects' }]} title="The kind of products we design and build"
        lead="These are illustrative concepts with sample data. Real case studies will be added here once client approvals are in place." />
      <section className="sec white cut" style={{ ['--prev' as string]: 'var(--ink)' }} aria-label="Project concepts">
        <div className="wrap">
          <div className="pj-grid">
            {ITEMS.map((p) => (
              <article className="pj" key={p.t}>
                <div className="pj-vis"><Badge />{p.vis}</div>
                <div className="pj-copy">
                  <h3>{p.t}</h3><p>{p.d}</p>
                  <ul>{p.pts.map((x) => <li key={x}>{x}</li>)}</ul>
                  <Tags t={p.tags} />
                </div>
              </article>
            ))}
          </div>
          <p className="fine" style={{ marginTop: 32, color: 'var(--mut-l)' }}>Looking for shipped products? See <Link to="/products" style={{ textDecoration: 'underline' }}>Water'O'Water and FyneerFlow</Link>.</p>
          <div className="proj-more"><Link to="/contact" className="btn btn-dark">Start your project <ArrowRight size={18} /></Link></div>
        </div>
      </section>
      <CtaBand prev="#fff" title="Have a project in mind?" text="Tell us the goal and we will suggest how to get there." />
    </>
  )
}
