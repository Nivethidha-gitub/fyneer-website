import { useState } from 'react'
import { Fit } from '../lib'
import { WowCustomer, WowRider, WowSupplier } from '../components/ProductMocks'
import { PageHero, CtaBand } from '../components/ui/Bits'
import { ProductActions } from '../components/ui/ProductLinks'
import { getProduct } from '../data/products'
import { Seo } from '../lib/Seo'

const P = getProduct('water-o-water')!
const BENEFITS = [
  { t: 'For customers', d: 'Ordering water becomes a minute on your phone instead of a call.', pts: ['Choose the quantity you need', 'Confirm the delivery address and preferred time', 'Place the order and follow it to delivery'], M: WowCustomer },
  { t: 'For suppliers', d: 'Every order sits in one list with a status, so nothing waits unseen.', pts: ['See new orders as they arrive', 'Track each order from placed to delivered', 'Hand orders to delivery riders'], M: WowSupplier },
  { t: 'For delivery riders', d: 'Riders see their own deliveries in order and mark each one done.', pts: ['A list of deliveries assigned to you', 'Work through them one by one', 'Mark a delivery as completed'], M: WowRider },
] as const
const ROLES = [
  { id: 'customer', t: 'Customer', d: 'Choose how much water you need, confirm where and when, and place the order from your phone.', M: WowCustomer },
  { id: 'supplier', t: 'Supplier', d: 'See new orders as they arrive, track their status and keep deliveries organised.', M: WowSupplier },
  { id: 'rider', t: 'Delivery rider', d: 'See the deliveries assigned to you, work through them in order and mark each one delivered.', M: WowRider },
] as const

export default function WaterOWater() {
  const [i, setI] = useState(0)
  const R = ROLES[i]
  return (
    <>
      <Seo path="/products/water-o-water" />
      <PageHero crumbs={[{ to: '/products', label: 'Products' }, { label: P.name }]} title={`${P.name}: water delivery without the phone calls`}
        lead="A connected platform for customers, water suppliers and delivery riders, from the first order to the doorstep."
        actions={<ProductActions p={P} contactLabel="Ask about Water'O'Water" />}>
        <div className="mock-row" aria-hidden="false">
          <div className="rp"><Fit w={220}><WowCustomer theme="dark" /></Fit></div>
          <div className="rp" style={{ marginTop: 40 }}><Fit w={220}><WowRider theme="light" /></Fit></div>
        </div>
      </PageHero>

      <section className="sec white" aria-labelledby="what-h">
        <div className="wrap lead-grid">
          <h2 id="what-h">What {P.name} is</h2>
          <div className="copy">
            <p>{P.name} is a water delivery platform from Fyneer. It brings the three people involved in every delivery, the customer, the supplier and the delivery rider, into one system.</p>
            <p>Each person gets a screen built for their job, and everyone works from the same order information.</p>
          </div>
        </div>
      </section>

      <section className="sec light cut" style={{ ['--prev' as string]: '#fff' }} aria-labelledby="prob-h">
        <div className="wrap">
          <div className="split-head"><h2 id="prob-h">The problem with ordering water today</h2><p>Water is a regular, repeat need, yet ordering and delivery are often handled informally.</p></div>
          <div className="cols3">
            <div><h3>Orders by call or message</h3><p>Requests arrive in different places and details get lost or misheard.</p></div>
            <div><h3>No clear view of status</h3><p>Customers wonder when the delivery will arrive. Suppliers wonder what is pending.</p></div>
            <div><h3>Deliveries tracked on paper</h3><p>Riders and suppliers lack a shared, up-to-date list of what is assigned and what is done.</p></div>
          </div>
        </div>
      </section>

      <section className="sec white cut cut-r" style={{ ['--prev' as string]: 'var(--paper)' }} aria-labelledby="order-h">
        <div className="wrap">
          <div className="split-head"><h2 id="order-h">How customers order</h2><p>Ordering is meant to take a minute.</p></div>
          <ol className="flow-steps">
            <li><h3>Choose the quantity</h3><p>Pick how much water you need.</p></li>
            <li><h3>Confirm address and time</h3><p>Check where the delivery goes and when you prefer it.</p></li>
            <li><h3>Place the order</h3><p>Submit it and follow the delivery as it progresses.</p></li>
          </ol>
        </div>
      </section>

      <section className="sec dark cut" style={{ ['--prev' as string]: '#fff' }} aria-labelledby="roles-h">
        <div className="wrap">
          <div className="split-head"><h2 id="roles-h">Three experiences, one system</h2><p>Select a role to see the screen built for it.</p></div>
          <div className="roles">
            <div className="role-tabs" role="tablist" aria-label="User roles">
              {ROLES.map((r, k) => (
                <button key={r.id} role="tab" id={`tab-${r.id}`} aria-selected={k === i} aria-controls="role-panel" className={k === i ? 'on' : ''} onClick={() => setI(k)}>
                  <b>{r.t}</b><span>{r.d}</span>
                </button>
              ))}
            </div>
            <div className="role-stage" id="role-panel" role="tabpanel" aria-labelledby={`tab-${R.id}`}>
              <div className="rp"><Fit w={220}><R.M theme="dark" /></Fit></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec light cut cut-r" style={{ ['--prev' as string]: 'var(--navy)' }} aria-labelledby="mgmt-h">
        <div className="wrap">
          <div className="split-head"><h2 id="mgmt-h">How suppliers and riders work</h2><p>The same order moves from the supplier to the rider without re-entering details.</p></div>
          <div className="cols3">
            <div><h3>Suppliers manage orders</h3><p>New orders appear in one list with a status, so nothing waits unseen.</p></div>
            <div><h3>Deliveries are assigned</h3><p>Orders are given to delivery riders, who see only the work that is theirs.</p></div>
            <div><h3>Riders manage deliveries</h3><p>Riders move through their list and mark deliveries as completed, keeping everyone informed.</p></div>
          </div>
        </div>
      </section>

      <section className="sec white cut" style={{ ['--prev' as string]: 'var(--paper)' }} aria-labelledby="ben-h">
        <div className="wrap">
          <div className="split-head"><h2 id="ben-h">What each person gains</h2><p>The same order, seen the way each role needs it.</p></div>
          {BENEFITS.map((b, k) => (
            <div key={b.t} className={`ffrow${k % 2 ? ' flip' : ''}`}>
              <div className="ffrow-copy">
                <h3>{b.t}</h3>
                <p>{b.d}</p>
                <ul>{b.pts.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div className="ffrow-vis wow-vis" aria-hidden="false"><div className="rp"><Fit w={220}><b.M theme={k % 2 ? 'dark' : 'light'} /></Fit></div></div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec light cut cut-r" style={{ ['--prev' as string]: '#fff' }} aria-labelledby="cap-h">
        <div className="wrap">
          <div className="split-head"><h2 id="cap-h">Main capabilities</h2></div>
          <div className="capg">
            <div><h3>Mobile ordering</h3><p>Customers place water orders from their phone.</p></div>
            <div><h3>Order management</h3><p>Suppliers view and track every order.</p></div>
            <div><h3>Delivery assignment</h3><p>Orders are passed to delivery riders.</p></div>
            <div><h3>Delivery tracking</h3><p>Status updates as an order moves from placed to delivered.</p></div>
            <div><h3>Role-based screens</h3><p>Customers, suppliers and riders each see what they need.</p></div>
            <div><h3>One shared record</h3><p>All three roles work from the same order information.</p></div>
          </div>
          <p className="fine" style={{ color: 'var(--mut-l)' }}>Screens shown are illustrations with sample data.</p>
        </div>
      </section>

      <CtaBand prev="#fff" title="Interested in Water'O'Water?" text="Tell us about your water delivery business and we will get back to you." label="Contact us" />
    </>
  )
}
