import { ArrowRight } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { SiteLink } from '../components/ui/SiteLink'
import { PageHero, CtaBand } from '../components/ui/Bits'
import { Fit } from '../lib'
import { FlowDash, FlowPhone, WowCustomer, WowRider } from '../components/ProductMocks'
import { Seo } from '../lib/Seo'

export default function Products() {
  const [wow, flow] = PRODUCTS
  return (
    <>
      <Seo path="/products" />
      <PageHero crumbs={[{ label: 'Products' }]} title="Software Fyneer builds for everyday operations"
        lead="Two products from our own team: one for water delivery, one for mosque finance and management." />
      <section className="sec light cut" style={{ ['--prev' as string]: 'var(--ink)' }} aria-label="Products">
        <div className="wrap prod-overview">
          <article className="pover">
            <div className="prod-vis pv-a">
              <div className="pv-a1"><Fit w={220}><WowCustomer theme="light" /></Fit></div>
              <div className="pv-a2"><Fit w={220}><WowRider theme="dark" /></Fit></div>
            </div>
            <div className="prod-copy">
              <small>{wow.kind}</small><h2 style={{ fontSize: '2rem', color: 'var(--txt-l)' }}>{wow.name}</h2><p>{wow.summary}</p>
              <SiteLink to={`/products/${wow.slug}`} className="btn btn-dark">Explore {wow.name} <ArrowRight size={18} /></SiteLink>
            </div>
          </article>
          <article className="pover">
            <div className="prod-vis pv-b">
              <div className="pv-b1"><Fit w={560}><FlowDash theme="light" /></Fit></div>
              <div className="pv-b2"><Fit w={220}><FlowPhone theme="dark" /></Fit></div>
            </div>
            <div className="prod-copy">
              <small>{flow.kind}</small><h2 style={{ fontSize: '2rem', color: 'var(--txt-l)' }}>{flow.name}</h2><p>{flow.summary}</p>
              <SiteLink to={`/products/${flow.slug}`} className="btn btn-dark">Explore {flow.name} <ArrowRight size={18} /></SiteLink>
            </div>
          </article>
        </div>
      </section>
      <CtaBand prev="var(--paper)" title="Want a product like this for your business?" text="We also build custom software around your own operations." />
    </>
  )
}
