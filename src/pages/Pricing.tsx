import { Check } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { Seo } from '@/components/Seo'
import { ButtonLink, LoginButton, SignupButton } from '@/components/ui/Buttons'
import { buyHref, routes, site } from '@/config/site'
import { GST_REGISTERED, pricingFaqs, PRICING_PLANS, type Cycle } from '@/content/pricing'
import { trackBuyCta } from '@/lib/analytics'

const inr = (n: number) => `₹${n.toLocaleString('en-IN', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`
const withGst = (n: number) => Math.round(n * 1.18 * 100) / 100

export function Pricing() {
  const [cycle, setCycle] = useState<Cycle>('monthly')

  return (
    <>
      <Seo path="/pricing" />
      <div className="page-hero">
        <div className="mx-auto max-w-3xl px-5 pb-10 pt-28 text-center lg:px-8">
          <h1 className="font-serif text-5xl leading-tight">Simple pricing for Indian trades businesses</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-muted">
            Start with 14 days free, no card needed. Then pick a plan by the size of your team. Pay monthly or yearly by UPI
            AutoPay or card through Razorpay.
          </p>
          <div className="mt-8 inline-flex rounded-full bg-paper p-1" role="radiogroup" aria-label="Billing period">
            {(['monthly', 'yearly'] as Cycle[]).map((c) => (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={cycle === c}
                onClick={() => setCycle(c)}
                className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition ${
                  cycle === c ? 'bg-white text-ink shadow-[0_4px_14px_-6px_rgba(26,17,14,0.25)]' : 'text-muted hover:text-ink'
                }`}
              >
                {c === 'monthly' ? 'Monthly' : 'Yearly: 2 months free'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section id="plans" className="scroll-mt-24 bg-white">
        <div className="mx-auto grid max-w-6xl gap-5 px-5 py-12 md:grid-cols-3 lg:px-8">
          {PRICING_PLANS.map((p) => {
            const price = cycle === 'yearly' ? p.yearly : p.monthly
            return (
              <article
                key={p.code}
                className={`relative flex flex-col rounded-3xl border bg-white p-7 ${
                  p.featured ? 'border-2 border-brand shadow-[0_24px_48px_-28px_rgba(254,94,32,0.55)]' : 'border-line'
                }`}
              >
                {p.featured ? (
                  <span className="absolute -top-3 left-7 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">Most popular</span>
                ) : null}
                <h2 className="text-2xl font-semibold text-ink">{p.name}</h2>
                <p className="mt-1 text-sm text-muted">{p.blurb}</p>
                <p className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-serif text-5xl text-ink">{inr(price)}</span>
                  <span className="text-sm text-muted">/{cycle === 'yearly' ? 'year' : 'month'}</span>
                </p>
                <p className="mt-1 text-sm text-muted">
                  {GST_REGISTERED
                    ? `+ 18% GST (${inr(withGst(price))} in all)${cycle === 'yearly' ? `, that is ${inr(Math.round(p.yearly / 12))} a month` : ''}`
                    : cycle === 'yearly'
                      ? `That is ${inr(Math.round(p.yearly / 12))} a month, billed once a year`
                      : 'Billed monthly. Cancel any time.'}
                </p>
                <ul className="mt-6 flex-1 space-y-2.5 text-[15px]">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <Check size={18} className="mt-0.5 shrink-0 text-success" aria-hidden />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  to={buyHref(p.code, cycle)}
                  external
                  className="mt-8 w-full"
                  kind={p.featured ? 'primary' : 'ink'}
                  onClick={() => trackBuyCta(p.code, cycle)}
                >
                  Buy {p.name}
                </ButtonLink>
              </article>
            )
          })}
        </div>
        <p className="mx-auto max-w-3xl px-5 pb-12 text-center text-sm leading-6 text-muted">
          Prices are per business{GST_REGISTERED ? ' and exclude 18% GST' : ', with nothing added at checkout'}. Every plan includes GST quotations and tax invoices, WhatsApp send, the voice
          assistant, and the same account on Android and the web. Buy now, or pick your plan inside the app any time during the trial.
        </p>
      </section>

      <section id="trial" className="scroll-mt-24 border-y border-line bg-cream">
        <div className="mx-auto grid max-w-5xl gap-8 px-5 py-14 md:grid-cols-[1.2fr_1fr] lg:px-8">
          <div>
            <h2 className="font-serif text-4xl">How the free trial works</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 leading-7 text-ink">
              <li>Create your account. Everything is unlocked for 14 days, with no card.</li>
              <li>Invite your team and send real quotes and invoices.</li>
              <li>Choose a plan in Settings, Plan &amp; billing, before day 14. Billing starts the day you choose.</li>
            </ol>
            <p className="mt-5 leading-7 text-muted">
              If the trial ends without a plan, your account becomes read-only. You can still open and download every quote,
              invoice and report. Nothing is deleted, and choosing a plan unlocks it straight away.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <SignupButton label="Start free trial" location="pricing-trial" />
              <LoginButton kind="ink" location="pricing-trial" />
            </div>
          </div>
          <div id="join" className="scroll-mt-24 rounded-3xl bg-white p-7">
            <h3 className="text-xl font-semibold">Joining a team?</h3>
            <p className="mt-2 leading-7 text-muted">
              If your owner invited you, do not start a new account. Open the invite, or log in with the invited email. Team
              members do not pay separately; the owner's plan covers them.
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">
              On a phone, invites can also open with <code className="rounded bg-paper px-1">{site.joinDeepLink}</code>.
            </p>
            <div className="mt-5">
              <LoginButton kind="ink" label="Log in to your team" location="pricing-join" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16 lg:px-8">
        <h2 className="font-serif text-4xl">Pricing questions</h2>
        <dl className="mt-8 space-y-6">
          {pricingFaqs.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold text-ink">{f.q}</dt>
              <dd className="mt-1.5 leading-7 text-muted">{f.a}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-sm text-muted">
          More questions? <Link className="font-semibold text-brand-dark" to={routes.contact}>Contact us</Link>.
        </p>
      </section>
    </>
  )
}
