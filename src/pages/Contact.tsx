import { useSearchParams } from 'react-router-dom'
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { PageHero } from '../components/ui/Bits'
import { ContactForm } from '../components/ContactForm'
import { SITE } from '../config/site'
import { Seo } from '../lib/Seo'

export default function Contact() {
  const [params] = useSearchParams()
  const topic = params.get('topic') ?? ''
  return (
    <>
      <Seo path="/contact" />
      <PageHero crumbs={[{ label: 'Contact' }]} title="Tell us what you need" lead="Send a message and we will reply by email. You can also call or write to us directly." />
      <section className="sec dark contact" aria-label="Contact details and form" style={{ paddingTop: 72 }}>
        <div className="contact-glow" aria-hidden="true" />
        <div className="wrap contact-grid" style={{ alignItems: 'start' }}>
          <div className="cp-info">
            <h2>Talk to our team</h2>
            <p>Share your goal, your timeline and any existing systems. The more detail, the more useful our first reply.</p>
            <ul className="cp-list">
              <li><Phone size={18} aria-hidden="true" /><a href={SITE.phoneHref}>{SITE.phone}</a></li>
              <li><Mail size={18} aria-hidden="true" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              {SITE.links.linkedin && <li><ExternalLink size={18} aria-hidden="true" /><a href={SITE.links.linkedin} target="_blank" rel="noopener noreferrer">Fyneer on LinkedIn</a></li>}
              <li><MapPin size={18} aria-hidden="true" /><address><b>{SITE.legalName}</b><br />{SITE.address.lines.map((l) => <span key={l}>{l}<br /></span>)}</address></li>
            </ul>
            <div className="cp-steps"><b>What happens next</b><p>We read your message, ask any questions by email and suggest a next step.</p></div>
          </div>
          <ContactForm defaultTopic={topic} />
        </div>
      </section>
    </>
  )
}
