import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { SiteLink } from '../ui/SiteLink'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react'
import { Logo } from '../Logo'
import { ALL_PRODUCTS, ALL_SERVICES, NAV_PRODUCTS, NAV_SERVICES, type NavItem } from '../../data/nav'
import { SITE } from '../../config/site'

type Menu = 'services' | 'products'
const link = ({ isActive }: { isActive: boolean }) => (isActive ? 'on' : '')

function MegaMenu({ id, label, to, items, all, open, setOpen, cols }: { id: Menu; label: string; to: string; items: NavItem[]; all: { to: string; label: string }; open: boolean; setOpen: (v: boolean) => void; cols: number }) {
  const { pathname } = useLocation()
  const wrap = useRef<HTMLDivElement>(null)
  const timer = useRef<number>()
  const enter = () => { window.clearTimeout(timer.current); setOpen(true) }
  const leave = () => { timer.current = window.setTimeout(() => setOpen(false), 140) }
  return (
    <div className="dd" ref={wrap} onMouseEnter={enter} onMouseLeave={leave}
      onBlur={(e) => { if (!wrap.current?.contains(e.relatedTarget as Node)) setOpen(false) }}
      onKeyDown={(e) => { if (e.key === 'Escape') { setOpen(false); wrap.current?.querySelector('button')?.focus() } }}>
      <button type="button" className={`dd-btn${pathname.startsWith(to) ? ' on' : ''}`} aria-expanded={open} aria-controls={`dd-${id}`} onClick={() => setOpen(!open)}>
        {label}<ChevronDown size={15} className={open ? 'rot' : ''} aria-hidden="true" />
      </button>
      {open && (
        <motion.div id={`dd-${id}`} className={`dd-panel mega cols-${cols}`} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}>
          <ul>
            {items.map((it) => (
              <li key={it.to}>
                <SiteLink to={it.to} onClick={() => setOpen(false)}>
                  <span className="mi"><it.icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
                  <span className="mt"><b>{it.label}</b><small>{it.desc}</small></span>
                </SiteLink>
              </li>
            ))}
          </ul>
          <Link to={all.to} className="mega-all" onClick={() => setOpen(false)}>{all.label}<ArrowRight size={16} aria-hidden="true" /></Link>
        </motion.div>
      )}
    </div>
  )
}

function MobileGroup({ label, items, all, open, onToggle, onNavigate }: { label: string; items: NavItem[]; all: { to: string; label: string }; open: boolean; onToggle: () => void; onNavigate: () => void }) {
  return (
    <div className="sheet-group">
      <button type="button" aria-expanded={open} onClick={onToggle}>{label}<ChevronDown size={20} className={open ? 'rot' : ''} aria-hidden="true" /></button>
      {open && (
        <ul>
          <li><Link to={all.to} onClick={onNavigate}>{all.label}</Link></li>
          {items.map((it) => <li key={it.to}><SiteLink to={it.to} onClick={onNavigate}>{it.label}</SiteLink></li>)}
        </ul>
      )}
    </div>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [dd, setDd] = useState<Menu | null>(null)
  const [group, setGroup] = useState<Menu | null>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { setMenu(false); setDd(null) }, [pathname])
  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', esc)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc) }
  }, [menu])
  const close = () => setMenu(false)

  return (
    <header className={`hdr${scrolled ? ' is-scrolled' : ''}${menu ? ' is-open' : ''}`}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap hdr-in">
        <Link to="/" className="brand" aria-label="Fyneer Technologies home" onClick={close}><Logo tone="on-light" /></Link>
        <nav className="hdr-nav" aria-label="Primary">
          <NavLink to="/" end className={link}>Home</NavLink>
          <NavLink to="/about" className={link}>About</NavLink>
          <MegaMenu id="services" label="Services" to="/services" items={NAV_SERVICES} all={ALL_SERVICES} cols={2} open={dd === 'services'} setOpen={(v) => setDd(v ? 'services' : null)} />
          <MegaMenu id="products" label="Products" to="/products" items={NAV_PRODUCTS} all={ALL_PRODUCTS} cols={1} open={dd === 'products'} setOpen={(v) => setDd(v ? 'products' : null)} />
          <NavLink to="/projects" className={link}>Projects</NavLink>
          <NavLink to="/contact" className={link}>Contact</NavLink>
        </nav>
        <div className="hdr-cta">
          <a className="hdr-phone" href={SITE.phoneHref} aria-label={`Call ${SITE.phone}`}><Phone size={16} aria-hidden="true" /><span>{SITE.phone}</span></a>
          <Link to="/contact" className="btn btn-primary btn-sm hdr-talk">Let’s Talk <ArrowUpRight size={16} /></Link>
          <button type="button" className="menu-btn" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(!menu)}>
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <div id="mobile-menu" className={`sheet${menu ? ' open' : ''}`} {...(!menu ? { inert: '' as unknown as boolean } : {})}>
        <div className="wrap">
          <Link to="/" onClick={close}>Home<ArrowUpRight size={20} /></Link>
          <Link to="/about" onClick={close}>About<ArrowUpRight size={20} /></Link>
          <MobileGroup label="Services" items={NAV_SERVICES} all={ALL_SERVICES} open={group === 'services'} onToggle={() => setGroup(group === 'services' ? null : 'services')} onNavigate={close} />
          <MobileGroup label="Products" items={NAV_PRODUCTS} all={ALL_PRODUCTS} open={group === 'products'} onToggle={() => setGroup(group === 'products' ? null : 'products')} onNavigate={close} />
          <Link to="/projects" onClick={close}>Projects<ArrowUpRight size={20} /></Link>
          <Link to="/contact" onClick={close}>Contact<ArrowUpRight size={20} /></Link>
          <Link to="/contact" className="btn btn-primary" onClick={close}>Let’s Talk</Link>
          <div className="sheet-contact">
            <a href={SITE.phoneHref}><Phone size={16} aria-hidden="true" />{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}><Mail size={16} aria-hidden="true" />{SITE.email}</a>
          </div>
        </div>
      </div>
    </header>
  )
}
