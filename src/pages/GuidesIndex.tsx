import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Seo } from '@/components/Seo'
import { pageByPath, pages } from '@/seo/catalog'
import { Link } from 'react-router'

const clusterLabel: Record<string, string> = {
  'fsm-india': 'Choosing software',
  gst: 'GST',
  whatsapp: 'WhatsApp',
  jobs: 'Jobs and visits',
  payments: 'Payments',
  amc: 'AMC',
}

export function GuidesIndex() {
  const page = pageByPath('/guides')!
  const articles = pages.filter((p) => p.path.startsWith('/guides/') && p.ogType === 'article')
  return (
    <>
      <Seo path="/guides" />
      <div className="mx-auto max-w-3xl px-5 pb-20 pt-28 lg:px-8">
        <Breadcrumbs items={page.breadcrumbs} />
        <h1 className="mt-4 font-serif text-4xl md:text-5xl">Guides for Indian service businesses</h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          Original, practical writing for business owners — not recycled feature cards. Nothing here is
          tax, legal or filing advice.
        </p>
        <ul className="mt-10 space-y-3">
          {articles.map((a) => (
            <li key={a.path} className="surface-card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{clusterLabel[a.cluster] || 'Guide'}</p>
              <h2 className="mt-1 font-serif text-2xl">
                <Link to={a.path}>{a.title.replace(/ — NutBold$/, '')}</Link>
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">{a.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
