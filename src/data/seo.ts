import { SERVICES } from './services'
import { PRODUCTS } from './products'

export interface Seo { path: string; title: string; description: string; noindex?: boolean }

const BRAND = 'Fyneer Technologies'

export const SEO: Seo[] = [
  { path: '/', title: `${BRAND} | Engineering Digital Experiences`, description: 'Fyneer Technologies builds web and mobile apps, APIs, IT support and UiPath automation for businesses that want to grow with dependable technology.' },
  { path: '/about', title: `About Us | ${BRAND}`, description: 'Learn how Fyneer Technologies helps startups and established businesses simplify processes, cut costs and scale with custom software and automation.' },
  { path: '/services', title: `Services | ${BRAND}`, description: 'Web, mobile and PWA development, backend and API engineering, IT support, UiPath and business process automation from one team.' },
  ...SERVICES.map((s) => ({ path: `/services/${s.slug}`, title: `${s.seo.title} | ${BRAND}`, description: s.seo.description })),
  { path: '/products', title: `Products | ${BRAND}`, description: "Products from Fyneer Technologies: Water'O'Water for water delivery and FyneerFlow for mosque finance and management." },
  ...PRODUCTS.map((p) => ({ path: `/products/${p.slug}`, title: `${p.seo.title} | ${BRAND}`, description: p.seo.description })),
  { path: '/projects', title: `Projects | ${BRAND}`, description: 'Illustrative project concepts showing the web, mobile, PWA and automation work Fyneer Technologies designs and builds.' },
  { path: '/contact', title: `Contact | ${BRAND}`, description: 'Contact Fyneer Technologies about web and mobile apps, automation and IT support. Email support@fyneer.com or call +91 7200407409.' },
  { path: '/privacy-policy', title: `Privacy Policy | ${BRAND}`, description: 'How Fyneer Technologies collects, uses and protects personal information on this website.' },
  { path: '/terms-and-conditions', title: `Terms and Conditions | ${BRAND}`, description: 'The terms that apply when you use the Fyneer Technologies website and services.' },
  { path: '/404', title: `Page not found | ${BRAND}`, description: 'The page you are looking for could not be found.', noindex: true },
]

export const seoFor = (path: string) => SEO.find((s) => s.path === path)
