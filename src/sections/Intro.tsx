import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SITE } from '../config/site'

export const PRINCIPLES = [
  ['Clear strategy', 'Technology choices made for the long term, explained in plain language.'],
  ['Smart planning', 'Practical plans that turn an idea into scoped, reviewable steps.'],
  ['Fast execution', 'Short build cycles with working software you can see and test.'],
  ['Ongoing support', 'We stay with you after launch as your needs grow.'],
]

export function Intro() {
  return (
    <section className="sec white cut intro" aria-labelledby="intro-h">
      <div className="blueprint light" aria-hidden="true" />
      <div className="wrap about-grid">
        <div className="about-copy">
          <h2 id="intro-h">Real problems. Real technology.</h2>
          <p>
            {SITE.name} helps startups and established businesses simplify processes, cut costs and scale with custom applications,
            automation and dependable IT support. We are a team based in Tamil Nadu, India.
          </p>
          <p>We focus on what moves the needle: smart, scalable technology that delivers results, not just features.</p>
          <Link to="/about" className="btn btn-dark">About Fyneer <ArrowRight size={18} /></Link>
        </div>
        <div className="about-side">
          <dl className="about-list">
            {PRINCIPLES.map(([t, d]) => (
              <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
