/**
 * FyneerFlow copy is based on the FyneerFlow project files (web app, mobile app, shared packages).
 * Owner must confirm feature lists before launch (see DEPLOYMENT.md).
 * CTA buttons render only when a real URL is filled in below.
 */
export interface Product {
  slug: 'water-o-water' | 'fyneerflow'
  name: string
  kind: string
  summary: string
  seo: { title: string; description: string }
  /** Real, verified links only. Leave empty until confirmed. */
  links: { android: string; ios: string; web: string }
}

export const PRODUCTS: Product[] = [
  {
    slug: 'water-o-water',
    name: "Water'O'Water",
    kind: 'Water delivery platform',
    summary: 'Customers order water, suppliers manage orders, and delivery riders handle drop-offs, all in one connected system.',
    seo: {
      title: "Water'O'Water: Water Delivery App",
      description: "Water'O'Water connects customers, water suppliers and delivery riders in one ordering and delivery platform by Fyneer Technologies.",
    },
    links: { android: '', ios: '', web: '' },
  },
  {
    slug: 'fyneerflow',
    name: 'FyneerFlow',
    kind: 'Mosque finance and management platform',
    summary: 'Record donations, rents and expenses, track budgets and share clear statements with your committee, on the web and on a phone.',
    seo: {
      title: 'FyneerFlow: Mosque Finance and Management Software',
      description: 'FyneerFlow by Fyneer Technologies helps mosque committees record income and expenses, manage rents and santha, track budgets and produce monthly and annual statements.',
    },
    links: { android: '', ios: '', web: '' },
  },
]

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug)
