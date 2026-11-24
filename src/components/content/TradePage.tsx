import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Seo } from '@/components/Seo'
import { JoinButton, SignupButton } from '@/components/ui/Buttons'
import type { SeoPage } from '@/seo/catalog'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

const GUIDES = [
  { to: '/guides/gst-quotation-format', label: 'GST quotation format, line by line' },
  { to: '/guides/amc-contracts-for-service-businesses', label: 'AMC contracts for service businesses' },
  { to: '/guides/billing-app-vs-field-service-app', label: 'Billing app or field service app?' },
  { to: '/guides/field-service-software-india', label: 'What a business needs from field service software' },
]

export function TradePage({
  page,
  h1,
  lede,
  jobs,
  children,
  more,
}: {
  page: SeoPage
  h1: string
  lede: string
  jobs: string[]
  children: ReactNode
  more: { to: string; label: string }[]
}) {
  return (
    <>
      <Seo path={page.path} />
      <article className="mx-auto max-w-3xl px-5 pb-20 pt-28 lg:px-8">
        <Breadcrumbs items={page.breadcrumbs} />
        <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{h1}</h1>
        <p className="mt-4 text-lg leading-8 text-muted">{lede}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <SignupButton label="Start free trial" location={page.path} />
          <JoinButton kind="ink" location={page.path} />
        </div>
        <h2 className="mt-14 font-serif text-3xl">Work this page is written for</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
          {jobs.map((j) => (
            <li key={j}>{j}</li>
          ))}
        </ul>
        <div className="article-prose mt-10 space-y-5 text-[17px] leading-8">{children}</div>
        {page.faqs?.length ? (
          <section className="mt-12" aria-labelledby="trade-faq">
            <h2 id="trade-faq" className="font-serif text-3xl">
              Questions owners ask
            </h2>
            <dl className="mt-4 space-y-5">
              {page.faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold">{f.q}</dt>
                  <dd className="mt-1 leading-7 text-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}
        <p className="mt-10 text-sm text-muted">
          NutBold does not collect UPI, file GSTR or ITR, or attach PDFs through WhatsApp links.
          Android first.
        </p>
        <section className="mt-12" aria-labelledby="trade-guides">
          <h2 id="trade-guides" className="font-serif text-2xl">
            Guides for running the business
          </h2>
          <ul className="mt-3 space-y-1 text-[15px]">
            {GUIDES.map((g) => (
              <li key={g.to}>
                <Link className="inline-block py-1.5 text-electric-dark underline-offset-4 hover:underline" to={g.to}>
                  {g.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <ul className="mt-6 space-y-2 text-sm">
          {more.map((m) => (
            <li key={m.to}>
              <Link className="text-electric-dark" to={m.to}>
                {m.label}
              </Link>
            </li>
          ))}
        </ul>
      </article>
    </>
  )
}
