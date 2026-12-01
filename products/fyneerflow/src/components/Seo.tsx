import { useEffect } from 'react'
import { SITE, siteUrl } from '../config/site'
import { seoFor } from '../data/seo'

function meta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
  el.setAttribute('content', value)
}

/** Keeps the title, description, canonical and social tags in step with the route. Static copies are written at build time. */
export function Seo({ path }: { path: string }) {
  useEffect(() => {
    const s = seoFor(path)
    if (!s) return
    const url = siteUrl(path)
    document.title = s.title
    meta('name', 'description', s.description)
    meta('name', 'robots', s.noindex ? 'noindex, follow' : 'index, follow')
    meta('property', 'og:title', s.title)
    meta('property', 'og:description', s.description)
    meta('property', 'og:url', url)
    meta('property', 'og:type', 'website')
    meta('property', 'og:site_name', SITE.name)
    meta('property', 'og:image', `${SITE.url}${SITE.base}/og-image.jpg`)
    meta('name', 'twitter:card', 'summary_large_image')
    meta('name', 'twitter:title', s.title)
    meta('name', 'twitter:description', s.description)
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link) }
    link.href = url
  }, [path])
  return null
}
