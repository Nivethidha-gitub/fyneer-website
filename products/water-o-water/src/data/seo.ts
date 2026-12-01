import { SITE } from '../config/site'
import { FAQS, FLOWS } from './content'

export interface SeoEntry {
  path: string
  title: string
  description: string
  h1: string
  noindex?: boolean
  /** Extra JSON-LD for this page (the organisation, website and app data are added on the home page by the build). */
  extra?: () => Record<string, unknown>[]
}

const N = SITE.name

export const SEO: SeoEntry[] = [
  { path: '/', h1: `${N}: the water delivery app`, title: `${N} (WoW): Water Delivery App | Order Water Cans Online`,
    description: `${N} is a water delivery app for ordering water cans online. Customers order, suppliers manage orders and riders deliver, all in one system.` },
  { path: '/about', h1: `About ${N}`, title: `About ${N}: Online Water Can Ordering and Delivery`,
    description: `Learn what ${N} is, the problem it solves and how it makes ordering and delivering water cans simpler for customers, suppliers and riders.` },
  { path: '/how-it-works', h1: `How ${N} works`, title: `How ${N} Works: Order, Manage and Deliver Water`,
    description: `See how customers order water cans, how suppliers manage orders and deliveries, and how riders complete deliveries in the ${N} app.`,
    extra: () => FLOWS.map((f) => ({ '@context': 'https://schema.org', '@type': 'HowTo', name: `How ${f.role.toLowerCase()} use ${N}`, step: f.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.t, text: s.d })) })) },
  { path: '/features', h1: `${N} features`, title: `${N} Features: Water Can Delivery App Capabilities`,
    description: `Explore ${N} features: online water can ordering, delivery address and time, order management, delivery assignment and delivery tracking.` },
  { path: '/download', h1: `Download the ${N} app`, title: `Download the ${N} App | Water Delivery App`,
    description: `Download the ${N} water delivery app. Official download links appear here as soon as the app is published, with installation steps.` },
  { path: '/login', h1: `Log in to ${N}`, title: `${N} Login | Customer, Supplier and Rider Sign-in`,
    description: `Log in or get started with ${N}. Choose customer, supplier or rider to continue to the right sign-in.` },
  { path: '/support', h1: `${N} support and FAQ`, title: `${N} Support, Contact and FAQ`,
    description: `Contact ${N} support and read answers to common questions about ordering water, roles, downloading the app and logging in.`,
    extra: () => [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] },
  { path: '/privacy', h1: 'Privacy policy', title: `Privacy Policy | ${N}`, description: `How ${N} handles personal information. Draft policy pending legal review.` },
  { path: '/terms', h1: 'Terms and conditions', title: `Terms and Conditions | ${N}`, description: `Terms for using the ${N} website and app. Draft terms pending legal review.` },
  { path: '/404', h1: 'Page not found', title: `Page not found | ${N}`, description: 'The page you asked for does not exist.', noindex: true },
]

export const seoFor = (path: string): SeoEntry | undefined => SEO.find((e) => e.path === path)
