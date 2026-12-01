import { Seo } from '../components/Seo'
import { PageHead } from '../components/Bits'
import { SITE } from '../config/site'

const o = SITE.owner
const PRIVACY: [string, string][] = [
  ['Who we are', `${SITE.name} is a product of ${o.legalName}, ${o.address.join(', ')}.`],
  ['What we collect', 'On this website we collect nothing about you unless you email or call us. Then we keep the details you give us, such as your name, email address and the content of your message, to reply to you. The app stores the mosque’s financial records and member details needed to run the service; the exact list must be confirmed against the live app before publication.'],
  ['How we use it', 'To answer your questions and to run the record-keeping service your mosque asks for.'],
  ['Sharing', 'We do not sell personal information. A mosque’s records are visible only to people its administrators have given access, according to their role.'],
  ['Your choices', `You can ask us to see, correct or delete your information by emailing ${o.email}.`],
  ['Contact', `${o.email}, ${o.phone}.`],
]
const TERMS: [string, string][] = [
  ['Using the website and app', `By using ${SITE.name} you agree to use it lawfully and not to misuse the service or other users' information.`],
  ['Accounts and roles', 'Each person uses FyneerFlow with the role their mosque gives them. Keep your sign-in details private.'],
  ['Records and data', 'The mosque is responsible for the accuracy of the records it enters. Pricing, subscription and data-retention terms must be confirmed before publication.'],
  ['Availability', 'We work to keep the service available but cannot promise it will always be uninterrupted.'],
  ['Changes', 'We may update these terms. The date below shows the latest version.'],
  ['Contact', `${o.email}, ${o.phone}.`],
]

export default function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  const rows = kind === 'privacy' ? PRIVACY : TERMS
  return (
    <>
      <Seo path={`/${kind}`} />
      <PageHead title={kind === 'privacy' ? 'Privacy policy' : 'Terms and conditions'} lead="Draft pending legal review. Replace with the approved text before launch." />
      <section className="sec"><div className="wrap narrow legal">
        {rows.map(([h, t]) => (<div key={h}><h2>{h}</h2><p>{t}</p></div>))}
        <p className="fine" style={{ color: 'var(--mut)' }}>Draft last updated: November 2026.</p>
      </div></section>
    </>
  )
}
