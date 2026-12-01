import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { CtaBand, Head, PageHead } from '../components/Bits'
import { CustomerOrder } from '../components/Mocks'

export default function About() {
  return (
    <>
      <Seo path="/about" />
      <PageHead title="About Water’O’Water" lead="Water’O’Water (WoW) is a water delivery app. It brings customers, water suppliers and delivery riders into one system, from the first order to the doorstep." />

      <section className="sec" aria-labelledby="is-h">
        <div className="wrap two">
          <div>
            <h2 id="is-h">What it is</h2>
            <p>Water’O’Water is a mobile app for ordering and delivering water cans. Customers place orders from their phone. Suppliers see those orders and manage deliveries. Riders receive their assignments and complete them.</p>
            <p>Each person gets a screen built for their role, and everyone works from the same order information.</p>
          </div>
          <div className="rp center"><CustomerOrder theme="light" /></div>
        </div>
      </section>

      <section className="sec alt" aria-labelledby="prob-h">
        <div className="wrap">
          <Head id="prob-h" title="The problem it solves" text="Water is a repeat need, but ordering it is often informal." />
          <div className="cols3">
            <div className="rv-t"><h3>Orders by call or message</h3><p>Requests arrive in different places, and details get lost or misheard.</p></div>
            <div className="rv-t"><h3>No clear view of status</h3><p>Customers wonder when the delivery will arrive. Suppliers wonder what is still pending.</p></div>
            <div className="rv-t"><h3>Deliveries tracked on paper</h3><p>Riders and suppliers lack a shared, up-to-date list of what is assigned and what is done.</p></div>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="purpose-h">
        <div className="wrap two">
          <div>
            <h2 id="purpose-h">Our purpose</h2>
            <p>Make ordering and delivering water simple and clear for everyone involved. A customer should know their order was received. A supplier should know what to deliver next. A rider should know where to go.</p>
          </div>
          <div>
            <h2>How it makes things easier</h2>
            <ul className="ticks">
              <li>One place to order, instead of calls and messages</li>
              <li>The same order details for customer, supplier and rider</li>
              <li>A clear status from placed to delivered</li>
              <li>Deliveries handed to riders without re-entering details</li>
            </ul>
            <p style={{ marginTop: 18 }}><Link to="/how-it-works" className="tlink">See how it works</Link></p>
          </div>
        </div>
      </section>

      <section className="sec alt" aria-labelledby="by-h">
        <div className="wrap narrow">
          <h2 id="by-h">Made by Fyneer Technologies</h2>
          <p>Water’O’Water is built and run by <a href="/">Fyneer Technologies</a>, a software company in Tamil Nadu, India that designs web and mobile applications.</p>
        </div>
      </section>
      <CtaBand title="Try Water’O’Water" text="Download the app when it is published, or get in touch with any question." />
    </>
  )
}
