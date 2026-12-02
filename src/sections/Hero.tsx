import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ApiMock, ConsoleMock, FlowMock, PhoneMock } from '../components/Mockups'
import { IsoStack } from '../components/Iso'
import { Fit, prefersReduced } from '../lib'

const TRACES = [
  'M640 140 C560 130 500 150 440 200',
  'M640 140 C760 90 880 60 985 80',
  'M640 520 C760 580 880 560 975 520',
  'M640 520 C560 580 440 600 340 575',
]

function Stage() {
  const reduce = prefersReduced()
  return (
    <div className="stage">
      <svg className="stage-lines" viewBox="0 0 1280 660" aria-hidden="true">
        {TRACES.map((d, i) => (
          <g key={d}>
            <path d={d} className="trace" style={{ ['--i' as string]: i }} />
            {!reduce && (
              <circle r="3.5" className="trace-dot" style={{ animationDelay: `${1.65 + i * 0.4}s` }}>
                <animateMotion dur={`${3.4 + i * 0.5}s`} repeatCount="indefinite" begin={`${1.6 + i * 0.4}s`} path={d} />
              </circle>
            )}
          </g>
        ))}
      </svg>
      <div className="st st-iso" style={{ ['--i' as string]: 0, ['--k' as string]: 4 }}><IsoStack /></div>
      <div className="st st-console" style={{ ['--i' as string]: 1, ['--k' as string]: 10 }}>
        <div className="tilt-l"><Fit w={720}><ConsoleMock theme="light" /></Fit></div>
      </div>
      <div className="st st-api" style={{ ['--i' as string]: 3, ['--k' as string]: 14 }}><Fit w={420}><ApiMock /></Fit></div>
      <div className="st st-phone" style={{ ['--i' as string]: 2, ['--k' as string]: 14 }}><Fit w={220}><PhoneMock theme="light" /></Fit></div>
      <div className="st st-flow" style={{ ['--i' as string]: 4, ['--k' as string]: 8 }}>
        <div className="tilt-r"><Fit w={480}><FlowMock theme="light" /></Fit></div>
      </div>
    </div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (prefersReduced()) return
    const el = ref.current!
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--px', String(((e.clientX - r.left) / r.width - 0.5) * 2))
      el.style.setProperty('--py', String(((e.clientY - r.top) / r.height - 0.5) * 2))
    }
    el.addEventListener('pointermove', move)
    return () => el.removeEventListener('pointermove', move)
  }, [])

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-floor" />
        <div className="hero-grain" />
      </div>
      <div className="wrap hero-copy">
        <h1>
          <span className="h1-a">Engineering Digital Experiences.</span>
          <span className="h1-b">Empowering Business Growth.</span>
        </h1>
        <p className="hero-lead">
          From intelligent applications to enterprise automation, we build technology that transforms the way businesses operate.
        </p>
        <div className="hero-cta">
          <Link to="/contact" className="btn btn-primary btn-lg">
            Let’s Talk <ArrowRight size={18} />
          </Link>
          <Link to="/services" className="btn btn-glass btn-lg">Explore our services</Link>
        </div>
      </div>

      <div className="hero-stage-wrap">
        <Fit w={1280}><Stage /></Fit>
      </div>

      <div className="hero-m" aria-hidden="false">
        <div className="hm-iso"><IsoStack /></div>
        <div className="hm-console"><Fit w={720}><ConsoleMock theme="light" /></Fit></div>
        <div className="hm-phone"><Fit w={220}><PhoneMock theme="light" /></Fit></div>
      </div>
      <p className="wrap concept-note">Interfaces shown are illustrations with sample data.</p>
    </section>
  )
}
