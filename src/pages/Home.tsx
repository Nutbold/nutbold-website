import { GstPapers } from '@/components/GstPapers'
import { Seo } from '@/components/Seo'
import { HomeScreen, JobsScreen, QuoteScreen, VoiceScreen } from '@/components/device/screens'
import { LoginButton, SignupButton } from '@/components/ui/Buttons'
import { Reveal } from '@/components/ui/Reveal'
import { routes } from '@/config/site'
import { faqs } from '@/content/faq'
import { useState } from 'react'
import { Link } from 'react-router'

const industries = [
  { label: 'Electricians', to: routes.forElectricians },
  { label: 'Plumbing', to: routes.forPlumbers },
  { label: 'AC & HVAC', to: routes.forAc },
  { label: 'Appliance repair', to: null },
  { label: 'Interior fit-out', to: null },
  { label: 'On-site installation', to: null },
]

const facts = [
  ['Payments', 'NutBold records UPI, cash and bank. It does not collect or settle money.'],
  ['GST', 'You remain responsible for GST compliance. No GSTR filing, IRN or e-invoicing.'],
  ['ITR', 'Working-paper PDF for your CA. Not electronic filing.'],
  ['WhatsApp', 'Opens on the device. PDFs are shared separately.'],
  ['Voice', 'Assistant information leaves the device and is processed by Groq.'],
  ['Platform', 'Sign up at app.nutbold.com. Android is the field app. iOS is not the launch store.'],
]

const pillars = [
  {
    id: 'quote',
    tab: 'Win the job',
    title: 'Close the enquiry before it dies in WhatsApp.',
    body: 'Capture the customer and site, draft a GST quotation by voice, and open WhatsApp with a Namaste message. Share the PDF from the phone. Convert an approved quote into a job or invoice.',
    points: ['Voice draft in Indian languages', 'Catalog rates fill line items', 'Validity, follow-up, decline or expire'],
  },
  {
    id: 'visit',
    tab: 'Run the visit',
    title: 'See who is on which site — without standing in the office.',
    body: 'Assign a technician, put the visit on the calendar, keep photographs, and finish with a customer signature. Recurring AMC visits are in the 1.1.0 app.',
    points: ['Job cards and calendar', 'Visit photographs', 'Customer sign-off on the phone'],
  },
  {
    id: 'gst',
    tab: 'Bill in GST',
    title: 'Tax invoices that look like they belong to a serious shop.',
    body: 'GSTIN, PAN, HSN, CGST, SGST or IGST, amount in words, in-app preview. Classic GST, Navy and Saffron layouts. Files named like Quote-42-Shop.pdf.',
    points: ['Three GST layouts', 'Shop logo in Business Settings', 'You remain responsible for GST you issue'],
  },
  {
    id: 'books',
    tab: 'Keep the books',
    title: 'Record the money. Do not pretend to collect it.',
    body: 'UPI, cash or bank stays in GPay, PhonePe or your account. NutBold records the payment, writes a receipt PDF, and marks overdue after the due date.',
    points: ['UPI / cash / bank records', 'Receipt is not a tax invoice', 'ITR working paper for the CA'],
  },
] as const

const journey = [
  {
    n: '01',
    title: 'Someone asks for a price',
    body: 'Capture the client and the site. Speak the work in Indian languages. NutBold drafts a quotation; catalog rates fill the lines.',
  },
  {
    n: '02',
    title: 'Send it on WhatsApp',
    body: 'The customer chat opens with a Namaste message and the quote number. You share the PDF from the phone. A WhatsApp link cannot attach a file.',
  },
  {
    n: '03',
    title: 'Dispatch the visit',
    body: 'Convert the quote to a job. Assign a technician, schedule the visit, keep photographs, and collect a signature on site.',
  },
  {
    n: '04',
    title: 'Invoice, then record UPI',
    body: 'Issue a GST tax invoice. Record UPI, cash or bank. The money still moves outside NutBold. Overdue marks itself after the due date.',
  },
]

export function Home() {
  const [pillar, setPillar] = useState<(typeof pillars)[number]['id']>('quote')
  const active = pillars.find((p) => p.id === pillar) ?? pillars[0]

  return (
    <>
      <Seo path="/" />

      <section className="hero-wash relative overflow-hidden">
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-24 lg:pt-32">
          <div>
            <p className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.18em] text-brand ring-1 ring-brand/20">
              Field service for Indian trades
            </p>
            <h1 className="mt-5 font-serif text-[clamp(2.5rem,5.2vw,4.4rem)] leading-[1.04] tracking-tight text-ink">
              From first quote to GST invoice. One shop account.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              NutBold is field service software for electricians, plumbers, AC shops and on-site
              crews. Draft a quote by voice, send it on WhatsApp, dispatch the visit, invoice with
              GSTIN, and record UPI or cash.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <SignupButton label="Start free trial" location="home-hero" />
              <LoginButton kind="ink" location="home-hero" />
            </div>
            <p className="mt-4 text-sm text-muted">
              14 days. No credit card. Same account on the web and Android.{' '}
              <Link to={routes.join} className="font-semibold text-brand-dark underline-offset-4 hover:underline">
                Joining a team?
              </Link>
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {['Voice quotations', 'WhatsApp follow-up', 'GST invoices', 'UPI records', 'Team roles'].map(
                (item) => (
                  <li
                    key={item}
                    className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink ring-1 ring-line"
                  >
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>
          <div className="relative">
            <div className="pointer-events-none absolute -left-4 top-10 hidden opacity-90 lg:block">
              <div className="origin-top scale-[0.58]">
                <QuoteScreen />
              </div>
            </div>
            <div className="relative z-10 lg:ml-16">
              <HomeScreen />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-5 py-5 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Built for</p>
          {industries.map((item) =>
            item.to ? (
              <Link
                key={item.label}
                to={item.to}
                className="rounded-full bg-paper px-3.5 py-1.5 text-sm font-medium text-ink hover:bg-paper-2"
              >
                {item.label}
              </Link>
            ) : (
              <span
                key={item.label}
                className="rounded-full bg-paper px-3.5 py-1.5 text-sm font-medium text-ink"
              >
                {item.label}
              </span>
            ),
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <Reveal>
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">The shop loop</p>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl md:text-5xl">
            How a job moves through NutBold
          </h2>
          <p className="mt-4 max-w-2xl text-[16px] leading-7 text-muted">
            US field-service products sell dispatch boards and card payments. Indian shops still live
            in WhatsApp, GST and UPI. NutBold is built around that day.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {journey.map((step) => (
            <Reveal key={step.n}>
              <article className="surface-card h-full p-6">
                <p className="text-[12px] font-semibold tracking-[0.16em] text-brand">{step.n}</p>
                <h3 className="mt-3 font-serif text-2xl leading-snug">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{step.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">
            One platform, four jobs
          </p>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl md:text-5xl">
            The all-in-one system for an Indian service shop — without pretending to be a bank or a GST portal.
          </h2>
          <div className="mt-8 flex flex-wrap gap-2">
            {pillars.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPillar(p.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  pillar === p.id
                    ? 'bg-brand text-white shadow-[0_10px_24px_-14px_rgba(254,94,32,0.9)]'
                    : 'bg-white text-ink ring-1 ring-line hover:bg-cream'
                }`}
              >
                {p.tab}
              </button>
            ))}
          </div>
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h3 className="font-serif text-3xl leading-snug">{active.title}</h3>
              <p className="mt-4 leading-7 text-muted">{active.body}</p>
              <ul className="mt-6 space-y-2">
                {active.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm text-ink">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                to={routes.features}
                className="mt-6 inline-block text-sm font-semibold text-brand-dark"
              >
                See every tool in the loop →
              </Link>
            </div>
            <div className="flex justify-center">
              {pillar === 'visit' ? <JobsScreen /> : pillar === 'gst' ? <HomeScreen /> : <QuoteScreen />}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">
              Voice assistant
            </p>
            <h2 className="mt-3 font-serif text-4xl">Talk through the job. Get a quotation back.</h2>
            <p className="mt-4 leading-7 text-muted">
              Speak requirements in Indian languages. Groq processes the information off-device and
              NutBold drafts a structured quotation. Catalog rates populate the lines so they are not
              ₹0.
            </p>
            <p className="mt-4 text-sm leading-6 text-muted">
              The assistant helps you write faster. It does not independently decide accurate
              business prices.
            </p>
          </Reveal>
          <div className="flex justify-center">
            <VoiceScreen />
          </div>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <Reveal>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">
              GST documents
            </p>
            <h2 className="mt-3 max-w-3xl font-serif text-4xl md:text-5xl">
              Invoices a customer can take to accounts.
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted">
              GSTIN, PAN, HSN, CGST, SGST or IGST, amount in words, in-app preview. You remain
              responsible for GST you issue. NutBold does not file GSTR or generate IRN.
            </p>
          </Reveal>
          <GstPapers />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">Roles</p>
            <h2 className="mt-3 font-serif text-4xl">One shop. Four ways of working.</h2>
            <ul className="mt-8 divide-y divide-line">
              {[
                ['Owner', 'GST, PAN, ITR working papers, team, invoices and the whole shop.'],
                ['Admin', 'Office staff. Collections, quotations and technician invitations.'],
                ['Supervisor', 'Quotations and field work. No invoice access.'],
                ['Technician', 'Assigned jobs, visits and customer sign-off.'],
              ].map(([r, b]) => (
                <li key={r} className="grid grid-cols-[120px_1fr] gap-4 py-4 sm:grid-cols-[140px_1fr]">
                  <p className="font-semibold">{r}</p>
                  <p className="text-sm leading-6 text-muted">{b}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">
              Built for India
            </p>
            <h2 className="mt-3 font-serif text-4xl">What imported FSM software skips.</h2>
            <dl className="mt-8 divide-y divide-line">
              {[
                ['WhatsApp, not email-first', 'Quotes leave the shop the way Indian customers already talk.'],
                ['GSTIN and HSN on the document', 'Not a US-style invoice with a tax line added later.'],
                ['UPI recorded, not collected', 'Money stays in GPay, PhonePe or the bank.'],
                ['Rupees and Indian languages', 'Voice draft and GST amount in words, for the shop you actually run.'],
              ].map(([dt, dd]) => (
                <div key={dt} className="py-4">
                  <dt className="font-semibold">{dt}</dt>
                  <dd className="mt-1 text-sm leading-6 text-muted">{dd}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">Start in three steps</p>
          <h2 className="mt-3 font-serif text-4xl">Open the shop. Add the crew. Run the next job.</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              ['1. Start the trial', 'Sign up at app.nutbold.com. No credit card. Create the shop in the browser.'],
              ['2. Add executives', 'Invite admin, supervisor and technicians when you are ready. Do not create a second shop.'],
              ['3. Run the loop', 'Quote, WhatsApp, dispatch, GST invoice, record UPI. Android uses the same account.'],
            ].map(([t, b]) => (
              <li key={t} className="surface-card p-6">
                <p className="font-serif text-2xl">{t}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">Straight facts</p>
        <h2 className="mt-3 font-serif text-4xl">Trust is being precise.</h2>
        <dl className="mt-10 grid overflow-hidden rounded-3xl border border-line bg-white md:grid-cols-2">
          {facts.map(([dt, dd]) => (
            <div key={dt} className="border-b border-line p-6 last:border-b-0 md:odd:border-r">
              <dt className="text-sm font-semibold">{dt}</dt>
              <dd className="mt-2 text-sm leading-6 text-muted">{dd}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-muted">
          Paid subscription plans are not final. Privacy and terms are public. Account deletion is in
          the app.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-8 lg:px-8">
        <h2 className="font-serif text-4xl">Straight answers</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-line bg-white px-4 py-3">
              <summary className="cursor-pointer list-none font-semibold">
                <span className="flex items-center justify-between gap-4">
                  {f.q}
                  <span className="text-muted group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-2 pb-2 text-sm leading-6 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 lg:px-8">
        <div className="cta-band mx-auto max-w-6xl overflow-hidden rounded-[32px] px-8 py-14 text-white md:px-14">
          <h2 className="font-serif text-4xl md:text-5xl">Start the 14-day trial. Run the next job from the site.</h2>
          <p className="mt-4 max-w-xl text-white/90">
            Create the shop in the browser, or log in if you already have one. No credit card. The
            Android app uses the same account.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SignupButton kind="light" label="Start free trial" location="home-footer" />
            <LoginButton location="home-footer" />
          </div>
        </div>
      </section>
    </>
  )
}
