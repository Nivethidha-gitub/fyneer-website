import { Droplets, Workflow, type LucideIcon } from 'lucide-react'
import { SERVICES } from './services'
import { PRODUCTS } from './products'

export interface NavItem { to: string; label: string; desc: string; icon: LucideIcon }

export const NAV_SERVICES: NavItem[] = SERVICES.map((s) => ({ to: `/services/${s.slug}`, label: s.nav, desc: s.summary, icon: s.icon }))
const PRODUCT_ICON = { 'water-o-water': Droplets, fyneerflow: Workflow } as const
export const NAV_PRODUCTS: NavItem[] = PRODUCTS.map((p) => ({ to: `/products/${p.slug}`, label: p.name, desc: p.summary, icon: PRODUCT_ICON[p.slug] }))
export const ALL_SERVICES = { to: '/services', label: 'All Services' }
export const ALL_PRODUCTS = { to: '/products', label: 'All Products' }
