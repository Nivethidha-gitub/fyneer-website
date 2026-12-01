import { SITE } from '../config/site'
import { FAQS, FLOWS } from './content'

export interface SeoEntry {
  path: string
  title: string
  description: string
  h1: string
  noindex?: boolean
  extra?: () => Record<string, unknown>[]
}

const N = SITE.name

export const SEO: SeoEntry[] = [
  { path: '/', h1: `${N}: mosque finance and management software`, title: `${N}: Mosque Finance and Management Software`,
    description: `${N} helps mosque committees record donations, rents and expenses, track budgets and share monthly and annual statements, on the web and on a phone.` },
  { path: '/about', h1: `About ${N}`, title: `About ${N} | Mosque Accounts Software`,
    description: `Learn what ${N} is, the problems it solves for mosque committees and how it keeps records clear for the people who give for the masjid.` },
  { path: '/how-it-works', h1: `How ${N} works`, title: `How ${N} Works | Recording, Budgets and Statements`,
    description: `See how clerks record income and expenses, how mosque admins manage members and deletions, and how trustees and area bodies read the numbers in ${N}.`,
    extra: () => FLOWS.map((f) => ({ '@context': 'https://schema.org', '@type': 'HowTo', name: `How ${f.role.toLowerCase()} use ${N}`, step: f.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.t, text: s.d })) })) },
  { path: '/features', h1: `${N} features`, title: `${N} Features | Income, Expenses, Budgets and Reports`,
    description: `Explore ${N} features: income and expense records, rent and santha, budgets with warnings, reports, PDF statements, corrections with reasons and area roll-ups.` },
  { path: '/get-started', h1: `Get started with ${N}`, title: `Get Started with ${N} | Web App and Mobile App`,
    description: `Open the ${N} web app, get the mobile app when it is published, or request a demo for your mosque.` },
  { path: '/login', h1: `Log in to ${N}`, title: `${N} Login | Sign in to Your Mosque Account`,
    description: `Sign in to your ${N} account on the web or the mobile app.` },
  { path: '/support', h1: `${N} support and FAQ`, title: `${N} Support, Contact and FAQ`,
    description: `Contact ${N} support, request a demo and read answers to common questions about recording, budgets, reports and access.`,
    extra: () => [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] },
  { path: '/privacy', h1: 'Privacy policy', title: `Privacy Policy | ${N}`, description: `How ${N} handles personal information. Draft policy pending legal review.` },
  { path: '/terms', h1: 'Terms and conditions', title: `Terms and Conditions | ${N}`, description: `Terms for using the ${N} website and app. Draft terms pending legal review.` },
  { path: '/404', h1: 'Page not found', title: `Page not found | ${N}`, description: 'The page you asked for does not exist.', noindex: true },
]

export const seoFor = (path: string): SeoEntry | undefined => SEO.find((e) => e.path === path)
