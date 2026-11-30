import { useInView } from '../lib'

const STEPS = [
  ['Discover', 'We learn your business, your users and the problem worth solving first.', 'Problem statement and goals'],
  ['Plan', 'A clear scope, timeline and technology choice you can sign off on.', 'Roadmap and estimate'],
  ['Design', 'Interfaces and flows you review and approve before development starts.', 'Clickable prototype'],
  ['Build', 'Short iterations with a working demo every week, tested as we go.', 'Weekly demos and tested releases'],
  ['Launch and support', 'A careful release, then monitoring and support that continues.', 'Live system and ongoing support'],
]

export function Process() {
  const [ref, seen] = useInView<HTMLOListElement>(0.25)
  return (
    <section className="sec dark cut process" id="process" aria-labelledby="proc-h">
      <div className="wrap">
        <div className="split-head">
          <h2 id="proc-h">How a project runs with Fyneer</h2>
          <p>Five stages, each ending with something you can review and approve, so there are no surprises at the end.</p>
        </div>
        <ol className={`steps${seen ? ' in' : ''}`} ref={ref}>
          <i className="steps-line" aria-hidden="true" />
          {STEPS.map(([t, d, out], i) => (
            <li key={t} style={{ ['--i' as string]: i }}>
              <span className="step-node">{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
              <div className="step-out"><small>You receive</small><b>{out}</b></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
