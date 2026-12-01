import { ExternalLink, Globe, Smartphone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { PageHead } from '../components/Bits'
import { LINKS, SITE, isSet } from '../config/site'

export default function Login() {
  const web = isSet(LINKS.webApp)
  return (
    <>
      <Seo path="/login" />
      <PageHead title="Log in to FyneerFlow" lead="Sign in on the FyneerFlow application itself. This website does not handle passwords. Your role, such as clerk, mosque admin or area role, comes with your account." />
      <section className="sec" aria-label="Choose how to sign in">
        <div className="wrap">
          <div className="cards two-up">
            <article className="card login-card">
              <span className="card-ico"><Globe size={22} /></span>
              <h2>Web app</h2>
              <p>For the committee room: dashboard, records, budgets and reports.</p>
              {web ? (
                <a className="btn btn-primary" href={LINKS.webApp} target="_blank" rel="noopener noreferrer">Sign in on the web <ExternalLink size={16} /></a>
              ) : (
                <p className="dl-soon" role="status"><b>Not connected yet</b><span>The web app sign-in link is added when the app address is set.</span></p>
              )}
            </article>
            <article className="card login-card">
              <span className="card-ico"><Smartphone size={22} /></span>
              <h2>Mobile app</h2>
              <p>For recording on the go. Install it from the official store link, then sign in with the same account.</p>
              <Link className="btn btn-outline" to="/get-started">Get the mobile app</Link>
            </article>
          </div>
          <p className="fine" style={{ color: 'var(--mut)' }}>New to FyneerFlow? <Link to="/support">Request a demo</Link> or email <a href={`mailto:${SITE.owner.email}`}>{SITE.owner.email}</a>. Your mosque admin can invite you.</p>
        </div>
      </section>
    </>
  )
}
