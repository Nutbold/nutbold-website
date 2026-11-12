import { Seo } from '@/components/Seo'
import { LoginButton, SignupButton } from '@/components/ui/Buttons'
import { playStoreConfigured, routes, site } from '@/config/site'
import { Link } from 'react-router'

export function Pricing() {
  return (
    <>
      <Seo path="/pricing" />
      <div className="page-hero">
        <div className="mx-auto max-w-3xl px-5 pb-12 pt-28 lg:px-8">
          <p className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand ring-1 ring-brand/20">
            Launch offer
          </p>
          <h1 className="mt-4 font-serif text-5xl">14 days free. No credit card.</h1>
          <p className="mt-4 text-lg leading-8 text-muted">
            Use the full shop loop — quotes, jobs, GST invoices, WhatsApp send and team invites —
            for fourteen days. You will not be charged in the app today. Paid rupee prices will be
            published here before anyone is billed.
          </p>
        </div>
      </div>

      <section id="offer" className="scroll-mt-24 border-y border-line bg-brand text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-6 lg:px-8">
          <p className="font-serif text-2xl">Launch offer: 14-day trial · ₹0 · no card</p>
          <SignupButton kind="light" label="Claim the trial" location="pricing-offer" />
        </div>
      </section>

      <section id="trial" className="scroll-mt-24 bg-white">
        <div className="mx-auto grid max-w-5xl gap-6 px-5 py-14 md:grid-cols-2 lg:px-8">
          <article className="surface-card p-8 ring-2 ring-brand/25">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Launch offer</p>
            <h2 className="mt-2 font-serif text-3xl">14-day trial</h2>
            <p className="mt-3 font-serif text-5xl">₹0</p>
            <p className="mt-1 text-sm text-muted">Fourteen days. No credit card.</p>
            <ul className="mt-6 space-y-2 text-sm leading-6">
              <li>Quotes, jobs, visits and GST invoices</li>
              <li>WhatsApp send from the phone</li>
              <li>Team invites — owner, admin, supervisor, technician</li>
              <li>Same account on the web and Android</li>
            </ul>
            <ol className="mt-6 list-decimal space-y-2 pl-5 text-sm leading-6 text-muted">
              <li>Sign up and create the shop in the browser.</li>
              <li>Invite the team when you are ready.</li>
              <li>
                {playStoreConfigured()
                  ? 'Install the Android app from Google Play and log in with the same email.'
                  : 'On Android, log in with the same email when the Play listing is published.'}
              </li>
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              <SignupButton label="Start free trial" location="pricing-trial" />
              <LoginButton kind="ink" location="pricing-trial" />
            </div>
            {playStoreConfigured() ? (
              <p className="mt-3 text-xs text-muted">
                Sign up opens the NutBold app. Android package {site.androidPackage} is on Google Play.
              </p>
            ) : (
              <p className="mt-3 text-xs leading-5 text-muted">
                Sign up opens the NutBold app. The Play Store listing is not public yet.
              </p>
            )}
          </article>
          <article className="rounded-3xl bg-cream p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">After the trial</p>
            <h2 className="mt-2 font-serif text-3xl">Shop plan</h2>
            <p className="mt-3 font-serif text-5xl">Soon</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Paid shop pricing will be listed here in rupees when in-app upgrade is live. There is
              no Razorpay settlement in NutBold today. The Upgrade button in Profile is not a
              checkout yet.
            </p>
            <p className="mt-4 text-sm leading-6 text-muted">
              We will not invent a monthly price. When the plan is ready, this card will show it.
            </p>
            <p className="mt-8 text-sm">
              Questions? <Link className="font-semibold text-brand-dark" to={routes.contact}>Contact</Link>
            </p>
          </article>
        </div>
      </section>

      <section id="join" className="scroll-mt-24 mx-auto max-w-3xl px-5 py-16 lg:px-8">
        <h2 className="font-serif text-4xl">Join a team</h2>
        <p className="mt-4 leading-7 text-muted">
          If the shop owner invited you, do not create a second shop. Open the invite they sent, or
          log in at the app with that email.
        </p>
        <p className="mt-3 text-sm leading-6 text-muted">
          On a phone, invites can also open with{' '}
          <code className="rounded bg-paper px-1">{site.joinDeepLink}</code>.
        </p>
        <div className="mt-6">
          <LoginButton kind="ink" label="Log in to your team" location="pricing-join" />
        </div>
        <p className="mt-10 text-sm text-muted">
          Distribution: Google Play (coming soon unless a listing URL is configured). Android first.
          iOS is not the launch store.
        </p>
      </section>
    </>
  )
}
