import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const TARGETS = '.split-head, .cols3 > div, .capg > div, .tile, .prod-card, .pover, .pj, .svc-row, .why-row, .ap li, .flow-steps li, .val-grid > div, .ben li, .other-svc a, .ledger-col, .about-list > div, .proj, .sol, .step'

/** Gently fades content in as it scrolls into view. Anything already on screen stays put, and content is never hidden if JavaScript fails. */
export function Reveal() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    const t = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>(TARGETS).forEach((el, i) => {
        const r = el.getBoundingClientRect()
        if (r.top < window.innerHeight * 0.92 && r.bottom > 0) return
        el.classList.add('rv')
        el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`
        io.observe(el)
      })
    }, 60)
    return () => { window.clearTimeout(t); io.disconnect() }
  }, [pathname])
  return null
}
