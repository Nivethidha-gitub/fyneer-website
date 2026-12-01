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
      <PageHead title="Support and contact" lead="Questions about ordering, your role or the app? We are happy to help." />
      <section className="sec" aria-labelledby="contact-h">
        <div className="wrap two">
          <div>
            <h2 id="contact-h">Contact us</h2>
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
