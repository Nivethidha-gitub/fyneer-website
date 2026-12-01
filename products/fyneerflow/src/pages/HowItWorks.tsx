import { Seo } from '../components/Seo'
import { CtaBand, PageHead } from '../components/Bits'
import { Fit } from '../components/Fit'
import { MOCKS } from '../components/Mocks'
import { FLOWS } from '../data/content'

export default function HowItWorks() {
  return (
    <>
      <Seo path="/how-it-works" />
      <PageHead title="How FyneerFlow works" lead="Each person in the committee has their own job. Here is what each one does, step by step." />
      {FLOWS.map((f, k) => {
        const M = MOCKS[f.mock]
        return (
          <section key={f.id} className={`sec${k % 2 ? ' alt' : ''}`} aria-labelledby={`${f.id}-h`}>
            <div className={`wrap two${k % 2 ? ' flip' : ''}`}>
              <div>
                <h2 id={`${f.id}-h`}>{f.role}</h2>
                <p className="sublead">{f.lead}</p>
                <ol className="steps">{f.steps.map((s) => (<li key={s.t} className="rv-t"><h3>{s.t}</h3><p>{s.d}</p></li>))}</ol>
              </div>
              <div className="mockbox rv-t"><Fit w={460}><M theme="light" /></Fit></div>
            </div>
          </section>
        )
      })}
      <p className="fine wrap" style={{ padding: '0 0 40px', color: 'var(--mut)' }}>Screens shown are illustrations with sample data.</p>
      <CtaBand title="See it for your mosque" text="Request a demo, or log in if you already have an account." />
    </>
  )
}
