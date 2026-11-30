import { Activity, Eye, FileText, FlaskConical, GitBranch, Hammer, Lock, PackageCheck, Plug, Rocket, ShieldCheck, type LucideIcon } from 'lucide-react'
import { TerminalMock } from '../components/Mockups'
import { useInView } from '../lib'

const STAGES: [LucideIcon, string][] = [
  [GitBranch, 'Code'], [Hammer, 'Build'], [FlaskConical, 'Test'], [ShieldCheck, 'Scan'], [Rocket, 'Release'], [Activity, 'Monitor'],
]
const CAPS: [LucideIcon, string, string][] = [
  [Plug, 'API-first design', 'Clear contracts between your apps, systems and partners.'],
  [FlaskConical, 'Automated testing', 'Critical paths are checked on every change, not just before launch.'],
  [Lock, 'Secure by default', 'Access control, input validation and dependency scanning built in.'],
  [PackageCheck, 'Repeatable releases', 'One-command deployments with a rollback plan ready.'],
  [Eye, 'Observability', 'Logs, metrics and alerts so problems surface early.'],
  [FileText, 'Clear handover', 'Documentation and walkthroughs so your team can own the system.'],
]

export function Engineering() {
  const [ref, seen] = useInView<HTMLDivElement>(0.3)
  return (
    <section className="sec dark cut cut-r engineering" id="engineering" aria-labelledby="eng-h">
      <div className="blueprint" aria-hidden="true" />
      <div className="wrap">
        <div className="split-head">
          <h2 id="eng-h">Built to be maintained, not just launched</h2>
          <p>Our engineering practices keep software reliable after the first release. Every change moves through the same path, from code to monitoring.</p>
        </div>

        <ol className="pipe" aria-label="Release pipeline">
          {STAGES.map(([Icon, t]) => (
            <li key={t}>
              <span className="pipe-node"><Icon size={20} strokeWidth={1.6} /></span>
              <b>{t}</b>
            </li>
          ))}
          <i className="pipe-run" aria-hidden="true" />
        </ol>

        <div className="eng-grid" ref={ref}>
          <TerminalMock run={seen} />
          <div className="caps">
            {CAPS.map(([Icon, t, d]) => (
              <div key={t} className="cap">
                <Icon size={20} strokeWidth={1.6} />
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
