import { Seo } from '../components/Seo'
import { CtaBand, PageHead } from '../components/Bits'
import { CustomerOrder, RiderDeliveries, SupplierOrders } from '../components/Mocks'
import { FEATURES } from '../data/content'

const GROUPS = ['Customers', 'Suppliers', 'Riders', 'Everyone'] as const

export default function Features() {
  return (
    <>
      <Seo path="/features" />
      <PageHead title="Water’O’Water features" lead="What each person can do in the app, from ordering water cans to completing a delivery." />
      <section className="sec" aria-label="Features by role">
        <div className="wrap">
          {GROUPS.map((g) => (
            <div key={g} className="fgroup">
              <h2>{g === 'Everyone' ? 'For everyone' : `For ${g.toLowerCase()}`}</h2>
              <div className="cards">
                {FEATURES.filter((f) => f.role === g).map((f) => (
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
          <div className="roles">
            <div className="role rv-t"><div className="rp"><CustomerOrder theme="light" /></div><h3>Customer</h3></div>
            <div className="role rv-t"><div className="rp"><SupplierOrders theme="light" /></div><h3>Supplier</h3></div>
            <div className="role rv-t"><div className="rp"><RiderDeliveries theme="light" /></div><h3>Rider</h3></div>
          </div>
          <p className="fine">Screens shown are illustrations with sample data.</p>
        </div>
      </section>
      <CtaBand title="Start with Water’O’Water" text="Download the app when it is published, or log in if you already have an account." />
    </>
  )
}
