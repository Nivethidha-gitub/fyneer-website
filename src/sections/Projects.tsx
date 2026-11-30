import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ConsoleMock, FlowMock, PhoneMock, PwaMock } from '../components/Mockups'
import { Fit } from '../lib'

const Badge = () => <span className="badge">Illustrative concept</span>
const Tags = ({ t }: { t: string[] }) => <div className="tags">{t.map((x) => <span key={x}>{x}</span>)}</div>

export function Projects() {
  return (
    <section className="sec white cut projects" id="projects" aria-labelledby="prj-h">
      <div className="wrap">
        <div className="split-head">
          <h2 id="prj-h">Featured projects</h2>
          <p>Illustrative concepts that show the kind of products we design and build. Real case studies are added once client approvals are in place.</p>
        </div>

        <article className="proj-lead">
          <div className="proj-lead-copy">
            <Badge />
            <h3>Operations command center</h3>
            <p>One workspace for orders, approvals and daily throughput, with a companion app for field staff. Built so a manager can see the whole day at a glance.</p>
            <ul className="proj-points">
              <li>Live order and automation status</li>
              <li>Role-based access for every team</li>
              <li>Mobile companion for drivers and site staff</li>
            </ul>
            <Tags t={['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Flutter']} />
          </div>
          <div className="proj-lead-vis" aria-hidden="false">
            <div className="pl-console"><Fit w={720}><ConsoleMock theme="dark" /></Fit></div>
            <div className="pl-phone"><Fit w={220}><PhoneMock theme="dark" /></Fit></div>
          </div>
        </article>

        <div className="proj-row">
          <article className="proj proj-a">
            <div className="proj-vis pa-vis"><Badge /><div className="pa-in"><Fit w={330}><PwaMock theme="light" /></Fit></div></div>
            <div className="proj-copy">
              <h3>Field service PWA</h3>
              <p>An installable app for site teams that keeps working with no signal and syncs the moment a connection returns.</p>
              <Tags t={['PWA', 'Offline sync', 'REST API']} />
            </div>
          </article>
          <article className="proj proj-b">
            <div className="proj-vis pb-vis"><Badge /><div className="pb-in"><Fit w={480}><FlowMock theme="light" /></Fit></div></div>
            <div className="proj-copy">
              <h3>Invoice automation</h3>
              <p>A UiPath workflow that reads, checks and posts supplier invoices into the ERP without manual entry.</p>
              <Tags t={['UiPath', 'Document processing', 'ERP']} />
            </div>
          </article>
        </div>
        <div className="proj-more"><Link to="/projects" className="btn btn-dark">See all projects <ArrowRight size={18} /></Link></div>
      </div>
    </section>
  )
}
