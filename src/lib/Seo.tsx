import { useEffect } from 'react'
import { SITE } from '../config/site'
import { seoFor } from '../data/seo'

const OG_IMAGE = `${SITE.domain}/og-image.png`

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

/** Canonical URL: trailing slash everywhere except the home page, which is the bare domain with a slash. */
export const canonical = (path: string) => `${SITE.domain}${path === '/' ? '/' : `${path}/`}`

/** Keeps title, description, canonical and social tags in sync with the route (static copies are written at build time). */
export function Seo({ path }: { path: string }) {
  useEffect(() => {
    const s = seoFor(path)
    if (!s) return
    document.title = s.title
    setMeta('name', 'description', s.description)
    setMeta('name', 'robots', s.noindex ? 'noindex, follow' : 'index, follow')
    setMeta('property', 'og:title', s.title)
    setMeta('property', 'og:description', s.description)
    setMeta('property', 'og:url', canonical(path))
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', SITE.name)
    setMeta('property', 'og:image', OG_IMAGE)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', s.title)
    setMeta('name', 'twitter:description', s.description)
    setMeta('name', 'twitter:image', OG_IMAGE)
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = canonical(path)
  }, [path])
  return null
}
