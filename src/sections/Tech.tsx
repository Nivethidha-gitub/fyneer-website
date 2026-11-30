import { Cpu, Layers, Server, Smartphone } from 'lucide-react'

const COLS = [
  { icon: Layers, title: 'Interface', note: 'What people see and use', items: ['React', 'TypeScript', 'Tailwind CSS', 'WordPress'] },
  { icon: Smartphone, title: 'Mobile', note: 'Apps on every device', items: ['Flutter', 'React Native', 'Progressive web apps'] },
  { icon: Server, title: 'Backend', note: 'Logic, data and APIs', items: ['Node.js', 'PHP and Laravel', 'REST APIs', 'MySQL and PostgreSQL'] },
  { icon: Cpu, title: 'Automation', note: 'Work that runs itself', items: ['UiPath Studio', 'UiPath Orchestrator', 'Document processing'] },
]

export function Tech() {
  return (
    <section className="sec graphite cut cut-r tech" aria-labelledby="tech-h">
      <div className="wrap">
        <div className="split-head">
          <h2 id="tech-h">The technology behind what we build</h2>
          <p>We choose tools to fit the problem. Interface, mobile, backend and automation are covered by one team, so nothing gets lost between vendors.</p>
        </div>
        <div className="ledger">
          {COLS.map((c) => (
            <div className="ledger-col" key={c.title}>
              <div className="ledger-head">
                <span className="ledger-ico"><c.icon size={20} strokeWidth={1.6} /></span>
                <h3>{c.title}</h3>
                <small>{c.note}</small>
              </div>
              <ul>
                {c.items.map((i) => (<li key={i}>{i}</li>))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
