import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Seo } from '../lib/Seo'

export default function NotFound() {
  return (
    <section className="nf">
      <Seo path="/404" />
      <div className="hero-bg" aria-hidden="true"><div className="hero-floor" /><div className="hero-grain" /></div>
      <div className="wrap nf-in">
        <span className="nf-code" aria-hidden="true">404</span>
        <h1>This page could not be found</h1>
        <p>The link may be old or mistyped. Try one of these instead.</p>
        <div className="nf-links">
          <Link to="/" className="btn btn-primary">Go to the home page <ArrowRight size={18} /></Link>
          <Link to="/services" className="btn btn-glass">Services</Link>
          <Link to="/contact" className="btn btn-glass">Contact</Link>
        </div>
      </div>
    </section>
  )
}
