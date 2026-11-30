import type { ReactNode } from 'react'
import { PageHero } from './Bits'
import { Seo } from '../../lib/Seo'

export interface LegalSection { id: string; title: string; body: ReactNode }

export function LegalPage({ path, title, lead, updated, sections }: { path: string; title: string; lead: string; updated: string; sections: LegalSection[] }) {
  return (
    <>
      <Seo path={path} />
      <PageHero crumbs={[{ label: title }]} title={title} lead={lead} />
      <section className="sec white cut" style={{ ['--prev' as string]: 'var(--ink)' }}>
        <div className="wrap prose-wrap">
          <nav className="toc" aria-label="On this page">
            {sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}
          </nav>
          <div className="prose">
            <span className="stamp">Last updated: {updated}</span>
            {sections.map((s) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id}>{s.title}</h2>
                {s.body}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
