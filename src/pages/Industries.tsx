import { Seo } from '@/components/Seo'
import { SignupButton } from '@/components/ui/Buttons'
import { industries } from '@/content/industries'
import { routes } from '@/config/site'
import { Link } from 'react-router'

export function Industries() {
  return (
    <>
      <Seo path="/industries" />
      <div className="page-hero">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-28 lg:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">Industries</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl md:text-5xl">
            Built for businesses that send people to the site.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
            NutBold is the same workflow for every trade: quote, WhatsApp, job, GST invoice, UPI
            record. These are the crews it is written for.
          </p>
        </div>
      </div>
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {industries.map((item) => (
            <article key={item.id} id={item.id} className="scroll-mt-28 rounded-[24px] bg-cream p-6">
              <h2 className="font-serif text-2xl">
                <Link to={item.to} className="hover:text-brand-dark">
                  {item.label}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">{item.blurb}</p>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-6xl px-5 text-sm text-muted lg:px-8">
          If your trade is missing, the same tools still apply.{' '}
          <Link className="font-semibold text-brand-dark" to={routes.features}>
            See features
          </Link>
          .
        </p>
        <div className="mt-8 flex justify-center">
          <SignupButton label="Start 14-day free trial" location="industries" />
        </div>
      </section>
    </>
  )
}
