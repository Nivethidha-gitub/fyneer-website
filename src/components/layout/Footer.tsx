import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '../Logo'
import { SITE } from '../../config/site'
import { SERVICES } from '../../data/services'
import { PRODUCTS } from '../../data/products'
import { SiteLink } from '../ui/SiteLink'

const SOCIAL: { key: keyof typeof SITE.links; label: string; d: string }[] = [
  { key: 'linkedin', label: 'LinkedIn', d: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.84-2.05 3.8-2.05 4.06 0 4.84 2.67 4.84 6.14V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.58V21h-4z' },
  { key: 'instagram', label: 'Instagram', d: 'M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.2-3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z' },
  { key: 'facebook', label: 'Facebook', d: 'M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.6V13h2.8v8z' },
  { key: 'x', label: 'X', d: 'M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.2 4.7H5.4z' },
]

export function Footer() {
  const social = SOCIAL.filter((s) => SITE.links[s.key])
  return (
    <footer className="footer">
      <div className="wrap foot-top">
        <div className="foot-brand">
          <Logo />
          <p className="foot-tag">{SITE.tagline}</p>
          {social.length > 0 && (
            <div className="social">
              {social.map((s) => (
                <a key={s.key} href={SITE.links[s.key]} aria-label={s.label} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={s.d} /></svg>
                </a>
              ))}
            </div>
          )}
        </div>
        <nav aria-label="Services">
          <h4>Services</h4>
          <ul>{SERVICES.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.nav}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Company">
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            {PRODUCTS.map((p) => <li key={p.slug}><SiteLink to={`/products/${p.slug}`}>{p.name}</SiteLink></li>)}
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
        <div>
          <h4>Reach us</h4>
          <ul className="foot-contact">
            <li><MapPin size={16} aria-hidden="true" /><address>{SITE.address.lines.map((l) => <span key={l}>{l}<br /></span>)}</address></li>
            <li><Phone size={16} aria-hidden="true" /><a href={SITE.phoneHref}>{SITE.phone}</a></li>
            <li><Mail size={16} aria-hidden="true" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="foot-word" aria-hidden="true">fyneer</div>
      <div className="wrap foot-bottom">
        <span>© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</span>
        <span className="foot-legal"><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms-and-conditions">Terms and Conditions</Link></span>
      </div>
    </footer>
  )
}
