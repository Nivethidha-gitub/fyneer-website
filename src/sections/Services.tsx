import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { MockFor } from '../components/ui/Mock'
import { SERVICES } from '../data/services'

const CLS: Record<string, string> = {
  'web-development': 't-web', 'mobile-development': 't-mobile', 'pwa-development': 't-pwa', 'backend-development': 't-api',
  'it-support': 't-it', 'uipath-automation': 't-uipath', 'business-automation': 't-bpa',
}

export function Services() {
  return (
    <section className="sec light cut services" id="services" aria-labelledby="svc-h">
      <div className="wrap">
        <div className="split-head">
          <h2 id="svc-h">Everything from first release to daily support</h2>
          <p>Seven services that cover the full life of a digital product, delivered by one team.</p>
        </div>
        <div className="board">
          {SERVICES.map((s) => (
            <article key={s.slug} className={`tile ${CLS[s.slug]}`}>
              <div className="tile-text">
                <h3><Link to={`/services/${s.slug}`} className="tile-link">{s.title}</Link></h3>
                <p>{s.summary}</p>
              </div>
              <span className="tile-go" aria-hidden="true"><ArrowUpRight size={18} /></span>
              <div className="tile-vis"><MockFor k={s.mock} /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
