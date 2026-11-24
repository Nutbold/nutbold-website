import { GstPapers } from '@/components/GstPapers'
import { HeroCollage } from '@/components/HeroCollage'
import { Seo } from '@/components/Seo'
import { DeviceStage } from '@/components/device/Phone'
import { AppDownloadButtons } from '@/components/ui/AppDownload'
import { HomeScreen, QuoteScreen } from '@/components/device/screens'
import { LoginButton, SignupButton } from '@/components/ui/Buttons'
import { Reveal } from '@/components/ui/Reveal'
import { routes } from '@/config/site'
import { industries } from '@/content/industries'
import { faqs } from '@/content/faq'
import { Link } from 'react-router'

const facts = [
  ['Payments', 'NutBold records UPI, cash and bank. It does not collect or settle money.'],
  ['GST', 'You remain responsible for GST compliance. No GSTR filing, IRN or e-invoicing.'],
  ['ITR', 'Working-paper PDF for your CA. Not electronic filing.'],
  ['WhatsApp', 'Opens on the device. PDFs are shared separately.'],
  ['Voice', 'Assistant information leaves the device and is processed securely by AI.'],
  ['Platform', 'Sign up at app.nutbold.com. Android is the field app. iOS is not the launch store.'],
]

const journey = [
  {
    n: '01',
    title: 'Someone asks for a price',
    body: 'Capture the client and the site. Speak the work. NutBold drafts a GST quotation; catalog rates fill the lines.',
  },
  {
    n: '02',
    title: 'Send it on WhatsApp',
    body: 'The customer chat opens with a Namaste message and the quote number. You share the PDF from the phone.',
  },
  {
    n: '03',
    title: 'Dispatch the visit',
    body: 'Assign a technician, schedule the visit, keep photographs, and collect a signature on site.',
  },
  {
    n: '04',
    title: 'Invoice, then record UPI',
    body: 'Issue a GST tax invoice. Record UPI, cash or bank. The money still moves outside NutBold.',
  },
]

export function Home() {
  return (
    <>
      <Seo path="/" />

      <section className="hero-wash overflow-x-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 pb-10 pt-[5.5rem] min-[1200px]:min-h-[100svh] lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:px-8 lg:pb-10 lg:pt-[5.75rem]">
          <div>
            <h1>
              <span className="inline-flex items-center rounded-full bg-white px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.08em] text-brand ring-1 ring-brand/20 sm:text-[11px] sm:tracking-[0.18em]">
                Field service software for Indian trades
              </span>
              <span className="sr-only">: </span>
              <span className="mt-4 block font-serif text-[clamp(2.35rem,4.6vw,4.05rem)] font-normal leading-[1.06] tracking-tight text-ink">
                From first quote to GST invoice. One business account.
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted sm:text-base sm:leading-7">
              Software for electricians, plumbers, AC businesses and on-site crews. Draft a quote by
              voice, send it on WhatsApp, dispatch the visit, invoice with GSTIN, and record UPI or
              cash.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <SignupButton label="Start free trial" location="home-hero" />
              <LoginButton kind="ink" location="home-hero" />
            </div>
            <p className="mt-3 text-sm text-muted">
              14 days. No credit card. Same account on the web and Android.{' '}
              <Link to={routes.join} className="inline-block py-2 font-semibold text-brand-dark underline-offset-4 hover:underline">
                Joining a team?
              </Link>
            </p>
            <div id="get-the-app" className="mt-5 scroll-mt-24">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Get the Android app</p>
              <AppDownloadButtons location="home-hero" className="mt-2" />
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Built for</p>
              {industries.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  className="inline-flex min-h-[36px] items-center rounded-full bg-white px-3 py-1.5 text-[13px] font-medium text-ink ring-1 ring-line hover:bg-paper"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <HeroCollage />
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <Reveal>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">The business loop</p>
            <h2 className="mt-3 max-w-3xl font-serif text-4xl md:text-5xl">How a job moves through NutBold</h2>
            <p className="mt-4 max-w-2xl text-[16px] leading-7 text-muted">
              Indian businesses still live in WhatsApp, GST and UPI. NutBold is built around that day.
            </p>
          </Reveal>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((item) => (
              <li key={item.n} className="rounded-[24px] bg-cream p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-brand">{item.n}</p>
                <h3 className="mt-3 font-serif text-2xl leading-snug">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="inside-the-app" className="bg-cream py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">Inside the app</p>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl md:text-4xl">
            The business home, and a quote you can send.
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-muted">
            Run jobs from the home screen. Open WhatsApp with a Namaste message for Verma Properties,
            then share the PDF from the phone.
          </p>
          <div className="mx-auto mt-8 grid max-w-[520px] grid-cols-2 items-start gap-3 sm:gap-8">
            <figure>
              <DeviceStage className="!max-w-none w-full">
                <HomeScreen />
              </DeviceStage>
              <figcaption className="mt-3 text-center text-[13px] font-semibold text-ink">
                Business home
              </figcaption>
              <p className="mt-0.5 text-center text-[12px] text-muted">Jobs, quotes, schedule.</p>
            </figure>
            <figure>
              <DeviceStage className="!max-w-none w-full">
                <QuoteScreen />
              </DeviceStage>
              <figcaption className="mt-3 text-center text-[13px] font-semibold text-ink">
                Quote QT-0042
              </figcaption>
              <p className="mt-0.5 text-center text-[12px] text-muted">GST + WhatsApp send.</p>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="grid items-center gap-10 overflow-hidden rounded-[32px] bg-ink px-6 py-10 text-white sm:px-10 lg:grid-cols-2 lg:py-14">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand-soft">
                Voice assistant
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-tight">Talk through the job. Get a quotation back.</h2>
              <p className="mt-4 max-w-xl leading-7 text-white/75">
                Speak in Indian languages. AI processes the information off-device and NutBold
                drafts a structured quotation. Catalog rates populate the lines so they are not ₹0.
              </p>
              <p className="mt-4 max-w-xl text-sm leading-6 text-white/55">
                The assistant helps you write faster. It does not independently decide accurate
                business prices.
              </p>
            </div>
            <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/10">
              <p className="text-[11px] uppercase tracking-[0.16em] text-white/45">Voice draft</p>
              <p className="mt-3 text-[15px] leading-6 text-white/90">
                “Two split ACs for Verma Properties, Andheri. Include copper piping and a 1-year AMC.”
              </p>
              <ul className="mt-5 space-y-2 text-sm">
                {[
                  ['Client', 'Amit Verma'],
                  ['Line 1', 'Split AC install × 2'],
                  ['Line 2', 'Copper piping 5m'],
                  ['Source', 'Your catalog'],
                ].map(([k, v]) => (
                    <li key={k} className="flex justify-between rounded-xl bg-white/10 px-3 py-2 ring-1 ring-white/10">
                    <span className="text-white/45">{k}</span>
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <Reveal>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">GST documents</p>
            <h2 className="mt-3 max-w-3xl font-serif text-4xl md:text-5xl">
              Invoices a customer can take to accounts.
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted">
              GSTIN, PAN, HSN, CGST, SGST or IGST, amount in words, in-app preview. You remain
              responsible for GST you issue. NutBold does not file GSTR or generate IRN.
            </p>
          </Reveal>
          <div className="mt-10">
            <GstPapers />
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 lg:grid-cols-2 lg:px-8">
          <div className="rounded-[28px] bg-white p-8 ring-1 ring-line">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">Roles</p>
            <h2 className="mt-3 font-serif text-3xl">One business. Four ways of working.</h2>
            <ul className="mt-6 divide-y divide-line">
              {[
                ['Owner', 'GST, PAN, ITR working papers, team, invoices and the whole business.'],
                ['Admin', 'Office staff. Collections, quotations and technician invitations.'],
                ['Supervisor', 'Quotations and field work. No invoice access.'],
                ['Technician', 'Assigned jobs, visits and customer sign-off.'],
              ].map(([r, b]) => (
                <li key={r} className="grid grid-cols-[110px_1fr] gap-3 py-3.5 sm:grid-cols-[130px_1fr]">
                  <p className="font-semibold">{r}</p>
                  <p className="text-sm leading-6 text-muted">{b}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[28px] bg-white p-8 ring-1 ring-line">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">Built for India</p>
            <h2 className="mt-3 font-serif text-3xl">What imported FSM software skips.</h2>
            <dl className="mt-6 divide-y divide-line">
              {[
                ['WhatsApp, not email-first', 'Quotes go out the way Indian customers already talk.'],
                ['GSTIN and HSN on the document', 'Not a US-style invoice with a tax line added later.'],
                ['UPI recorded, not collected', 'Money stays in GPay, PhonePe or the bank.'],
                ['Rupees and Indian languages', 'Voice draft and GST amount in words, for the business you actually run.'],
              ].map(([dt, dd]) => (
                <div key={dt} className="py-3.5">
                  <dt className="font-semibold">{dt}</dt>
                  <dd className="mt-1 text-sm leading-6 text-muted">{dd}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">Start in three steps</p>
          <h2 className="mt-3 font-serif text-4xl">Set up your account. Add the crew. Run the next job.</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              ['1', 'Start the trial', 'Sign up at app.nutbold.com. No credit card. Create your account in the browser.'],
              ['2', 'Add the crew', 'Invite admin, supervisor and technicians when you are ready. Do not create a second account.'],
              ['3', 'Run the loop', 'Quote, WhatsApp, dispatch, GST invoice, record UPI. Android uses the same account.'],
            ].map(([n, t, b]) => (
              <li key={n} className="rounded-[24px] bg-cream p-6">
                <p className="text-[12px] font-semibold tracking-[0.16em] text-brand">{n}</p>
                <p className="mt-2 font-serif text-2xl">{t}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">Straight facts</p>
          <h2 className="mt-3 font-serif text-4xl">Trust is being precise.</h2>
          <dl className="mt-10 grid overflow-hidden rounded-[28px] bg-white md:grid-cols-2">
            {facts.map(([dt, dd]) => (
              <div key={dt} className="border-b border-line p-6 last:border-b-0 md:odd:border-r">
                <dt className="text-sm font-semibold">{dt}</dt>
                <dd className="mt-2 text-sm leading-6 text-muted">{dd}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-muted">
            Plans from ₹299 a month plus GST after the 14-day trial. Privacy and terms are public.
            Account deletion is in the app.
          </p>
          <h2 className="mt-16 font-serif text-4xl">Straight answers</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-white px-5 py-4">
                <summary className="cursor-pointer list-none font-semibold">
                  <span className="flex items-center justify-between gap-4">
                    {f.q}
                    <span className="text-muted group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-2 pb-1 text-sm leading-6 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 lg:px-8">
        <div className="cta-band mx-auto max-w-6xl overflow-hidden rounded-[32px] px-8 py-14 text-white md:px-14">
          <h2 className="font-serif text-4xl md:text-5xl">Start the 14-day trial. Run the next job from the site.</h2>
          <p className="mt-4 max-w-xl text-white/90">
            Create your account in the browser, or log in if you already have one. No credit card. The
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
