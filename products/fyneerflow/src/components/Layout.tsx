import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { LogIn, Menu, X, CalendarCheck } from 'lucide-react'
import { Logo } from './Logo'
import { SITE } from '../config/site'

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/features', label: 'Features' },
  { to: '/get-started', label: 'Get started' },
  { to: '/support', label: 'Support' },
]

function ParentBar() {
  return (
    <div className="pbar">
      <div className="wrap pbar-in">
        <a href={SITE.owner.homeHref}>&larr; Fyneer Technologies</a>
        <span className="pbar-sep" aria-hidden="true" />
        <a href="/products/">All products</a>
        <a href="/products/water-o-water/">Water'O'Water</a>
      </div>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    document.body.classList.toggle('lock', open)
    return () => document.body.classList.remove('lock')
  }, [open])
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Link to="/" className="hdr-logo" aria-label="FyneerFlow home"><Logo /></Link>
        <nav id="main-nav" className={`nav${open ? ' open' : ''}`} aria-label="Main">
          {NAV.map((n) => <NavLink key={n.to} to={n.to} end={n.end}>{n.label}</NavLink>)}
          <div className="nav-cta-m">
            <Link to="/login" className="btn btn-ghost"><LogIn size={18} /> Login</Link>
            <Link to="/support" className="btn btn-primary"><CalendarCheck size={18} /> Request a demo</Link>
          </div>
        </nav>
        <div className="hdr-cta">
          <Link to="/login" className="btn btn-ghost btn-sm"><LogIn size={16} /> Login</Link>
          <Link to="/support" className="btn btn-primary btn-sm"><CalendarCheck size={16} /> Request a demo</Link>
        </div>
        <button className="burger" aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}

function Footer() {
  const o = SITE.owner
  return (
    <footer className="ftr">
      <div className="wrap ftr-in">
        <div className="ftr-brand">
          <Logo tone="dark" />
          <p>Clear records honour the trust of those who give for the masjid.</p>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          {NAV.slice(1).map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
          <Link to="/login">Login</Link>
        </nav>
        <div>
          <h2>Legal</h2>
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms and conditions</Link>
        </div>
        <div>
          <h2>Contact</h2>
          <a href={`mailto:${o.email}`}>{o.email}</a>
          <a href={o.phoneHref}>{o.phone}</a>
        </div>
      </div>
      <div className="wrap ftr-base">
        <span>&copy; {new Date().getFullYear()} {SITE.name}. A product of <a href={o.homeHref}>{o.name}</a>.</span>
      </div>
    </footer>
  )
}

const TARGETS = '.rv-t'

function useReveal(pathname: string) {
  useEffect(() => {
    window.scrollTo(0, 0)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    const t = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>(TARGETS).forEach((el, i) => {
        const r = el.getBoundingClientRect()
        if (r.top < window.innerHeight * 0.92 && r.bottom > 0) return
        el.classList.add('rv')
        el.style.transitionDelay = `${(i % 3) * 70}ms`
        io.observe(el)
      })
    }, 50)
    return () => { window.clearTimeout(t); io.disconnect() }
  }, [pathname])
}

export function Layout() {
  const { pathname } = useLocation()
  useReveal(pathname)
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ParentBar />
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  )
}
