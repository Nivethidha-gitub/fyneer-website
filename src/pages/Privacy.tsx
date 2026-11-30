import { LegalPage } from '../components/ui/LegalPage'
import { SITE, addressInline } from '../config/site'

const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>

export default function Privacy() {
  return (
    <LegalPage path="/privacy-policy" title="Privacy Policy" updated="26 November 2026"
      lead={`How ${SITE.legalName} handles personal information collected through this website.`}
      sections={[
        { id: 'who', title: 'Who we are', body: <p>This website is operated by {SITE.legalName}, {addressInline} (“Fyneer”, “we”, “us”). You can reach us at {mail} or {SITE.phone}.</p> },
        { id: 'collect', title: 'Information we collect', body: (<>
          <p>We collect only what is needed to run the website and answer you:</p>
          <ul>
            <li>Details you send through the contact form: your name, email address, optional phone number, the topic you choose and your message.</li>
            <li>Details you send us by email or phone.</li>
            <li>Technical data recorded by our web server, such as IP address, browser type, pages requested and time of request.</li>
          </ul></>) },
        { id: 'use', title: 'How we use it', body: (<>
          <ul>
            <li>To reply to your enquiry and discuss our services or products.</li>
            <li>To keep the website secure, prevent spam and fix technical problems.</li>
            <li>To meet legal obligations.</li>
          </ul>
          <p>We do not sell your personal information.</p></>) },
        { id: 'cookies', title: 'Cookies', body: <p>This website does not set advertising or tracking cookies of its own. If we add analytics or other third-party tools in future, we will update this policy and, where required, ask for your consent.</p> },
        { id: 'sharing', title: 'Who we share it with', body: <p>Your enquiry is delivered to our team by email. We share information with service providers that host the website or deliver email on our behalf, with professional advisers where needed, and with authorities when the law requires it. These providers may process data outside India.</p> },
        { id: 'retention', title: 'How long we keep it', body: <p>We keep enquiry details for as long as needed to respond and for a reasonable period afterwards to manage the relationship, unless the law requires longer. Server logs are kept for a limited period for security and troubleshooting.</p> },
        { id: 'rights', title: 'Your choices and rights', body: <p>You can ask us to access, correct or delete the personal information we hold about you, or to stop contacting you, by writing to {mail}. We will respond within a reasonable time and in line with applicable law.</p> },
        { id: 'security', title: 'Security', body: <p>We use reasonable technical and organisational measures to protect information. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.</p> },
        { id: 'children', title: 'Children', body: <p>This website is intended for businesses and is not directed at children under 13. We do not knowingly collect their personal information.</p> },
        { id: 'links', title: 'Links to other websites', body: <p>This website may link to other sites. We are not responsible for their content or privacy practices.</p> },
        { id: 'changes', title: 'Changes to this policy', body: <p>We may update this policy from time to time. The “last updated” date above shows when it last changed.</p> },
        { id: 'contact', title: 'Contact us', body: <p>Questions about this policy: {mail}, {SITE.phone}, {SITE.legalName}, {addressInline}.</p> },
      ]} />
  )
}
