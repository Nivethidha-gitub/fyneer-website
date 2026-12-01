import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PageHead } from '../components/Bits'
import { SITE } from '../config/site'
import { FAQS } from '../data/content'

export default function Support() {
  const o = SITE.owner
  return (
    <>
      <Seo path="/support" />
      <PageHead title="Support and contact" lead="Request a demo or ask a question. We are happy to help." />
      <section className="sec" aria-labelledby="contact-h">
        <div className="wrap two">
          <div>
            <h2 id="contact-h">Request a demo or contact us</h2>
            <p>Email or call us, and tell us the name of your mosque and how you keep records today. We will arrange a walk-through.</p>
            <ul className="contact">
              <li><Mail size={20} aria-hidden="true" /><a href={`mailto:${o.email}`}>{o.email}</a></li>
              <li><Phone size={20} aria-hidden="true" /><a href={o.phoneHref}>{o.phone}</a></li>
              <li><MapPin size={20} aria-hidden="true" /><address><b>{o.legalName}</b><br />{o.address.map((l) => <span key={l}>{l}<br /></span>)}</address></li>
            </ul>
            <p className="fine" style={{ color: 'var(--mut)' }}>Read our <Link to="/privacy">privacy policy</Link> and <Link to="/terms">terms and conditions</Link>.</p>
          </div>
          <div>
            <h2>Frequently asked questions</h2>
            <div className="faq">
              {FAQS.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
