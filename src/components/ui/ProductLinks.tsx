import { Link } from 'react-router-dom'
import { ArrowRight, Download, ExternalLink } from 'lucide-react'
import type { Product } from '../../data/products'

/** Renders store / product links only when real URLs have been configured in data/products.ts. */
export function ProductActions({ p, contactLabel }: { p: Product; contactLabel: string }) {
  const { android, ios, web } = p.links
  return (
    <>
      {android && <a className="btn btn-primary btn-lg" href={android} target="_blank" rel="noopener noreferrer"><Download size={18} /> Get it on Android</a>}
      {ios && <a className="btn btn-primary btn-lg" href={ios} target="_blank" rel="noopener noreferrer"><Download size={18} /> Get it on iOS</a>}
      {web && <a className="btn btn-primary btn-lg" href={web} target="_blank" rel="noopener noreferrer">Open {p.name} <ExternalLink size={18} /></a>}
      <Link to="/contact" className={android || ios || web ? 'btn btn-glass btn-lg' : 'btn btn-primary btn-lg'}>{contactLabel} <ArrowRight size={18} /></Link>
    </>
  )
}
