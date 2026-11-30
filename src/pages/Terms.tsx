import { LegalPage } from '../components/ui/LegalPage'
import { SITE, addressInline } from '../config/site'

const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>

export default function Terms() {
  return (
    <LegalPage path="/terms-and-conditions" title="Terms and Conditions" updated="26 November 2026"
      lead={`The terms that apply when you use the ${SITE.name} website.`}
      sections={[
        { id: 'accept', title: 'Acceptance of these terms', body: <p>By using this website you agree to these terms. The website is operated by {SITE.legalName}, {addressInline}. If you do not agree, please do not use it.</p> },
        { id: 'use', title: 'Use of the website', body: <p>You may use this website for lawful purposes only. You must not attempt to disrupt it, gain unauthorised access, send spam through the contact form or misuse its content.</p> },
        { id: 'services', title: 'Services and quotations', body: <p>Information on this website describes our services and products in general terms and is not a binding offer. Any work we do is governed by a separate written agreement or proposal that you accept.</p> },
        { id: 'ip', title: 'Intellectual property', body: <p>The text, design, logos and illustrations on this website belong to Fyneer or its licensors. You may not copy or reuse them without written permission. Interface images shown are illustrations with sample data.</p> },
        { id: 'links', title: 'Links to other websites', body: <p>We are not responsible for the content or practices of third-party websites that this site links to.</p> },
        { id: 'disclaimer', title: 'Disclaimer', body: <p>The website is provided “as is” and “as available”. We aim to keep information accurate but do not guarantee that it is complete, current or error-free, or that the website will be uninterrupted.</p> },
        { id: 'liability', title: 'Limitation of liability', body: <p>To the extent permitted by law, Fyneer is not liable for indirect or consequential loss arising from your use of this website.</p> },
        { id: 'law', title: 'Governing law', body: <p>These terms are governed by the laws of India. Disputes will be subject to the courts having jurisdiction in Tamil Nadu, unless the law provides otherwise.</p> },
        { id: 'severability', title: 'Severability', body: <p>If any part of these terms is found unenforceable, the remaining parts continue to apply.</p> },
        { id: 'changes', title: 'Changes to these terms', body: <p>We may update these terms. The date above shows the latest version, and continued use means you accept the update.</p> },
        { id: 'contact', title: 'Contact us', body: <p>Questions about these terms: {mail}, {SITE.phone}.</p> },
      ]} />
  )
}
