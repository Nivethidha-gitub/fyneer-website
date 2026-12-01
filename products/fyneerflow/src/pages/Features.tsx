import { Seo } from '../components/Seo'
import { CtaBand, PageHead } from '../components/Bits'
import { Fit } from '../components/Fit'
import { Budget, Dash, Reports, Santha } from '../components/Mocks'
import { FEATURES, type Group } from '../data/content'

const GROUPS: Group[] = ['Record', 'Plan and track', 'Report', 'Manage']

export default function Features() {
  return (
    <>
      <Seo path="/features" />
      <PageHead title="FyneerFlow features" lead="What the platform does, from the first donation entry to the trustees’ statement." />
      <section className="sec" aria-label="Features">
        <div className="wrap">
          {GROUPS.map((g) => (
            <div key={g} className="fgroup">
              <h2>{g}</h2>
              <div className="cards">
                {FEATURES.filter((f) => f.group === g).map((f) => (
                  <article key={f.title} className="card rv-t"><span className="card-ico"><f.icon size={22} /></span><h3>{f.title}</h3><p>{f.text}</p></article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="sec alt" aria-labelledby="shots-h">
        <div className="wrap">
          <h2 id="shots-h" style={{ marginBottom: 32 }}>The screens</h2>
          <div className="quad">
            <div className="mockbox rv-t"><Fit w={560}><Dash theme="light" /></Fit></div>
            <div className="mockbox rv-t"><Fit w={460}><Budget theme="light" /></Fit></div>
            <div className="mockbox rv-t"><Fit w={460}><Santha theme="light" /></Fit></div>
            <div className="mockbox rv-t"><Fit w={460}><Reports theme="light" /></Fit></div>
          </div>
          <p className="fine" style={{ color: 'var(--mut)' }}>Screens shown are illustrations with sample data.</p>
        </div>
      </section>
      <CtaBand title="Start with FyneerFlow" text="Request a demo, or log in if you already have an account." />
    </>
  )
}
