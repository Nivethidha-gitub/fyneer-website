import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { NetworkMap } from '../components/Network'
import { go } from '../lib'

const SOL = [
  { id: 'ops', title: 'Run operations from one place', text: 'Orders, approvals and reports in one workspace that every team trusts, instead of spreadsheets and email chains.', nodes: ['web', 'data', 'erp', 'mon'] },
  { id: 'cx', title: 'Give customers a better way to buy and book', text: 'Websites, mobile apps and portals that make ordering, booking and support simple, connected to your CRM and payments.', nodes: ['web', 'mobile', 'crm', 'pay'] },
  { id: 'auto', title: 'Automate the work nobody enjoys', text: 'Invoice handling, data entry and reporting move to UiPath robots that run every day, around your existing systems.', nodes: ['bots', 'docs', 'mail', 'erp'] },
  { id: 'it', title: 'Keep systems healthy and secure', text: 'Round-the-clock monitoring, backups and a support team that stays with you after delivery.', nodes: ['mon', 'srv', 'bak', 'data'] },
]

export function Solutions() {
  const [i, setI] = useState(0)
  const s = SOL[i]
  return (
    <section className="sec dark cut solutions" id="solutions" aria-labelledby="sol-h">
      <div className="wrap sol">
        <div className="sol-copy">
          <h2 id="sol-h">Digital solutions built around outcomes</h2>
          <p className="sol-sub">Start with the result you need. We connect the right systems to deliver it.</p>
          <div className="sol-list" role="tablist" aria-label="Business solutions">
            {SOL.map((x, k) => (
              <button
                key={x.id}
                role="tab"
                id={`sol-tab-${x.id}`}
                aria-selected={k === i}
                aria-controls="sol-panel"
                className={k === i ? 'on' : ''}
                onClick={() => setI(k)}
                onMouseEnter={() => setI(k)}
              >
                <span className="sol-t">{x.title}</span>
                {k === i && <span className="sol-d">{x.text}</span>}
              </button>
            ))}
          </div>
          <button className="btn btn-primary" onClick={() => go('contact')}>
            Plan your solution <ArrowRight size={18} />
          </button>
        </div>
        <div className="sol-map" id="sol-panel" role="tabpanel" aria-labelledby={`sol-tab-${s.id}`}>
          <i className="br tl" /><i className="br tr" /><i className="br bl" /><i className="br brr" />
          <NetworkMap key={s.id} active={s.nodes} />
        </div>
      </div>
    </section>
  )
}
