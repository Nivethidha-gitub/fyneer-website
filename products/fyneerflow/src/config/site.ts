/**
 * Everything that must be filled in by the owner lives here. Empty values are shown as clearly marked
 * placeholders on the site; no fake links are ever rendered.
 */
const env = (k: string): string | undefined =>
  (import.meta as unknown as { env?: Record<string, string> }).env?.[k] ?? (globalThis as unknown as { process?: { env?: Record<string, string> } }).process?.env?.[k]

export const SITE = {
  name: 'FyneerFlow',
  tagline: 'Mosque finance and management platform',
  /** Public address of the whole Fyneer website (this product lives under it). */
  url: (env('VITE_SITE_URL') || 'https://fyneer.com').replace(/\/+$/, ''),
  /** Where this product website lives inside the Fyneer domain. */
  base: '/products/fyneerflow',
  owner: {
    name: 'Fyneer Technologies',
    legalName: 'FYNEER TECHNOLOGIES (OPC) PRIVATE LIMITED',
    url: 'https://fyneer.com',
    homeHref: '/',
    email: 'support@fyneer.com',
    phone: '+91 7200 407 409',
    phoneHref: 'tel:+917200407409',
    address: ['NEW NO 49, KAYYEETHE MILLATH NAGAR', 'Mangadu, Sriperumbudur', 'Kanchipuram - 600122, Tamil Nadu, India'],
  },
} as const

/**
 * Real, verified links only. Leave a value empty until it exists.
 *  - webApp: the address of the FyneerFlow web application (its sign-in page)
 *  - playStore / apk: the published Google Play listing and an officially provided APK file
 *  - appStore: the App Store listing, if the iOS app is published
 *  - demo: optional booking link for demos. Empty = the demo button opens the Support page
 */
export const LINKS = {
  webApp: '',
  playStore: '',
  appStore: '',
  apk: '',
} as const

export const isSet = (v: string): boolean => v.trim().length > 0
export const siteUrl = (path: string): string => `${SITE.url}${SITE.base}${path === '/' ? '/' : `${path}/`}`
