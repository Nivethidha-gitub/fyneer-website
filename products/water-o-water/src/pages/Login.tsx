import { ExternalLink, ShoppingBag, ClipboardList, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { PageHead } from '../components/Bits'
import { LINKS, SITE, isSet } from '../config/site'

const ROLES = [
  { key: 'customer', icon: ShoppingBag, t: 'Customer', d: 'Order water cans and follow your deliveries.' },
  { key: 'supplier', icon: ClipboardList, t: 'Supplier', d: 'Manage orders, customers and deliveries.' },
  { key: 'rider', icon: Truck, t: 'Delivery rider', d: 'See your assigned deliveries and complete them.' },
] as const

export default function Login() {
  return (
    <>
      <Seo path="/login" />
      <PageHead title="Log in to Water’O’Water" lead="Choose your role to continue to the right sign-in. This website does not handle passwords. You sign in on the Water’O’Water application itself." />
      <section className="sec" aria-label="Choose your role">
        <div className="wrap">
          <div className="cards three">
            {ROLES.map((r) => {
              const url = LINKS.login[r.key]
              return (
                <article key={r.key} className="card login-card">
                  <span className="card-ico"><r.icon size={22} /></span>
                  <h2>{r.t}</h2>
                  <p>{r.d}</p>
                  {isSet(url) ? (
                    <a className="btn btn-primary" href={url} target="_blank" rel="noopener noreferrer">Log in as {r.t.toLowerCase()} <ExternalLink size={16} /></a>
                  ) : (
                    <p className="dl-soon" role="status"><b>Not connected yet</b><span>The {r.t.toLowerCase()} sign-in link is added when the app is live.</span></p>
                  )}
                </article>
              )
            })}
          </div>
          <p className="fine" style={{ color: 'var(--mut)' }}>New to Water&rsquo;O&rsquo;Water? <Link to="/download">Download the app</Link> or email <a href={`mailto:${SITE.owner.email}`}>{SITE.owner.email}</a> to get started.</p>
        </div>
      </section>
    </>
  )
}
