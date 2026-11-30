/** Single source of truth for company details. Used by the footer, contact page, legal pages and SEO. */
export const SITE = {
  name: 'Fyneer Technologies',
  legalName: 'FYNEER TECHNOLOGIES (OPC) PRIVATE LIMITED',
  domain: 'https://fyneer.com',
  tagline: 'Technology That Moves Business Forward.',
  email: 'support@fyneer.com',
  phone: '+91 7200407409',
  phoneHref: 'tel:+917200407409',
  address: {
    lines: ['NEW NO 49, KAYYEETHE MILLATH NAGAR', 'Mangadu, Sriperumbudur', 'Kanchipuram - 600122', 'Tamil Nadu, India'],
    street: 'NEW NO 49, KAYYEETHE MILLATH NAGAR, Mangadu',
    locality: 'Sriperumbudur, Kanchipuram',
    region: 'Tamil Nadu',
    postalCode: '600122',
    country: 'IN',
  },
  /** Set to real URLs once verified. Buttons only render when a value is present. */
  links: {
    linkedin: '',
    instagram: '',
    facebook: '',
    x: '',
  },
  /** Contact form endpoint: the TypeScript serverless function in api/contact.ts. */
  contactEndpoint: '/api/contact',
} as const

export const addressInline = SITE.address.lines.join(', ')
