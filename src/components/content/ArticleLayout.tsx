import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Seo } from '@/components/Seo'
import { TrialButton } from '@/components/ui/Buttons'
import type { SeoPage } from '@/seo/catalog'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

function prettyDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function ArticleLayout({
  page,
  lede,
  children,
  related,
}: {
  page: SeoPage
  lede: string
  children: ReactNode
  related: { to: string; label: string }[]
}) {
  return (
    <>
      <Seo path={page.path} />
      <article className="mx-auto max-w-2xl px-5 pb-20 pt-28 lg:px-8">
        <Breadcrumbs items={page.breadcrumbs} />
        <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{page.title.replace(' — NutBold', '')}</h1>
        <p className="mt-4 text-lg leading-8 text-muted">{lede}</p>
        {page.modified ? (
          <p className="mt-3 text-xs text-muted">
            Updated {prettyDate(page.modified)}
            {page.published ? ` · Published ${prettyDate(page.published)}` : ''}
          </p>
        ) : null}
        <div className="article-prose mt-10 space-y-5 text-[17px] leading-8 text-ink/90">{children}</div>
        <aside className="mt-14 border-t border-line pt-8">
          <p className="text-sm font-semibold">Related</p>
          <ul className="mt-3 space-y-2 text-sm">
            {related.map((r) => (
              <li key={r.to}>
                <Link className="text-electric-dark" to={r.to}>
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <TrialButton location={page.path} />
          </div>
        </aside>
      </article>
    </>
  )
}
