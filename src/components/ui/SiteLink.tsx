import type { ComponentProps } from 'react'
import { Link } from 'react-router-dom'

/** The two product websites are separate pages inside this deployment, so they need a normal page load, not client-side routing. */
export const isProductSite = (to: string): boolean => /^\/products\/(water-o-water|fyneerflow)(\/|$)/.test(to)

export function SiteLink({ to, children, ...rest }: ComponentProps<typeof Link>) {
  const path = typeof to === 'string' ? to : to.pathname ?? ''
  if (isProductSite(path)) {
    const { onClick, className, ...a } = rest as { onClick?: () => void; className?: string }
    return <a href={path.endsWith('/') ? path : `${path}/`} onClick={onClick} className={className} {...(a as object)}>{children}</a>
  }
  return <Link to={to} {...rest}>{children}</Link>
}
