import { Link } from 'react-router-dom'
import { ArrowRight, Download, LogIn, ShoppingBag, ClipboardList, Truck, CheckCircle2 } from 'lucide-react'
import { Seo } from '../components/Seo'
import { CtaBand, Head } from '../components/Bits'
import { CustomerOrder, CustomerTrack, RiderDeliveries, SupplierOrders } from '../components/Mocks'
import { FEATURES } from '../data/content'

const FLOW = [
  { icon: ShoppingBag, t: 'Customer orders', d: 'Chooses the cans, the address and the time.' },
  { icon: ClipboardList, t: 'Supplier receives', d: 'Sees the order in a list and assigns a rider.' },
  { icon: Truck, t: 'Rider delivers', d: 'Works through assigned deliveries.' },
  { icon: CheckCircle2, t: 'Everyone sees it done', d: 'The order is marked delivered for all three.' },
]

export default function Home() {
  return (
    <>
      <Seo path="/" />
      <section className="hero">
        <div className="hero-bg" aria-hidden="true"><span className="bub b1" /><span className="bub b2" /><span className="bub b3" /></div>
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="kicker">The water delivery app</p>
            <h1>Order water cans from your phone and follow every delivery</h1>
            <p className="lead">Water&rsquo;O&rsquo;Water (WoW) connects customers, water suppliers and delivery riders in one app, so ordering and delivering water is simple for everyone.</p>
            <div className="hero-btns">
              <Link to="/download" className="btn btn-primary btn-lg"><Download size={20} /> Download the app</Link>
              <Link to="/login" className="btn btn-outline btn-lg"><LogIn size={20} /> Login / Get started</Link>
            </div>
            <p className="hero-note">Customers, suppliers and riders each get a screen built for their job.</p>
          </div>
          <div className="hero-vis" aria-hidden="false">
            <div className="hv a"><CustomerOrder theme="light" /></div>
            <div className="hv b"><CustomerTrack theme="dark" /></div>
          </div>
        </div>
        <svg className="wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40C240 80 480 0 720 36s480 44 720 4V80H0Z" /></svg>
      </section>

      <section className="sec" aria-labelledby="what-h">
        <div className="wrap two">
          <div className="rv-t">
            <h2 id="what-h">Water delivery, without the phone calls</h2>
            <p>Water is a regular need, yet ordering and delivery are often handled by calls and messages where details get lost. Water&rsquo;O&rsquo;Water puts the order in one place, so the customer, the supplier and the rider all see the same information.</p>
            <Link to="/about" className="tlink">About Water&rsquo;O&rsquo;Water <ArrowRight size={18} /></Link>
          </div>
          <ul className="ticks rv-t">
            <li>Order water cans in a few taps</li>
            <li>Choose the delivery address and time</li>
            <li>Follow the order until it is delivered</li>
            <li>Suppliers manage orders, customers and deliveries</li>
            <li>Riders get their deliveries in one list</li>
          </ul>
        </div>
      </section>

      <section className="sec alt" aria-labelledby="how-h">
        <div className="wrap">
          <Head id="how-h" title="How it works" text="One order moves through three people without being re-entered." />
          <ol className="flow">
            {FLOW.map((f, i) => (
              <li key={f.t} className="rv-t"><span className="flow-ico"><f.icon size={22} /></span><small>Step {i + 1}</small><h3>{f.t}</h3><p>{f.d}</p></li>
            ))}
          </ol>
          <p className="center-link"><Link to="/how-it-works" className="tlink">See the steps for each role <ArrowRight size={18} /></Link></p>
        </div>
      </section>

      <section className="sec" aria-labelledby="feat-h">
        <div className="wrap">
          <Head id="feat-h" title="What you can do" text="Features for the three people involved in every delivery." />
          <div className="cards">
            {FEATURES.slice(0, 6).map((f) => (
              <article key={f.title} className="card rv-t"><span className="card-ico"><f.icon size={22} /></span><h3>{f.title}</h3><p>{f.text}</p></article>
            ))}
          </div>
          <p className="center-link"><Link to="/features" className="tlink">All features <ArrowRight size={18} /></Link></p>
        </div>
      </section>

      <section className="sec dark" aria-labelledby="roles-h">
        <div className="wrap">
          <Head id="roles-h" title="Built for every role" text="Each person sees only what they need to do their job." />
          <div className="roles">
            <div className="role rv-t"><div className="rp"><CustomerOrder theme="light" /></div><h3>Customers</h3><p>Order cans and follow the delivery.</p></div>
            <div className="role rv-t"><div className="rp"><SupplierOrders theme="light" /></div><h3>Suppliers</h3><p>Manage orders, customers and deliveries.</p></div>
            <div className="role rv-t"><div className="rp"><RiderDeliveries theme="light" /></div><h3>Riders</h3><p>Get assignments and mark deliveries done.</p></div>
          </div>
          <p className="fine">Screens shown are illustrations with sample data.</p>
        </div>
      </section>

      <CtaBand title="Ready to order water the easy way?" text="Download the app when it is published, or log in if you already have an account." />
    </>
  )
}
