import { Compass, HeartHandshake, Hammer, Sparkles, type LucideIcon } from 'lucide-react'

const ROWS: [LucideIcon, string, string][] = [
  [Compass, 'We build with purpose', 'Every service solves a real business need. No filler features and no jargon, just results you can measure.'],
  [Sparkles, 'Automation that thinks ahead', 'Automate today, scale tomorrow. We design systems that grow with your volume instead of being replaced by it.'],
  [HeartHandshake, 'Support that stays with you', 'We do not disappear after delivery. Monitoring and support keep your systems running and ready for what is next.'],
  [Hammer, 'Custom technology, tailored to you', 'Solutions shaped around your goals and your people, because one size never fits all.'],
]

export function Why() {
  return (
    <section className="sec light cut why" aria-labelledby="why-h">
      <div className="wrap">
        <h2 id="why-h" className="why-h">Why teams choose Fyneer</h2>
        <div className="why-rows">
          {ROWS.map(([Icon, t, d]) => (
            <div className="why-row" key={t}>
              <span className="why-ico"><Icon size={26} strokeWidth={1.5} /></span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
        <p className="why-tag">Technology that moves business forward.</p>
      </div>
    </section>
  )
}
