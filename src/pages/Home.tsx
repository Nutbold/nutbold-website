import { GstPapers } from '@/components/GstPapers'
import { Seo } from '@/components/Seo'
import { Workflow } from '@/components/Workflow'
import { HomeScreen, VoiceScreen, WelcomeScreen } from '@/components/device/screens'
import { LoginButton, SignupButton } from '@/components/ui/Buttons'
import { Reveal } from '@/components/ui/Reveal'
import { routes } from '@/config/site'
import { faqs } from '@/content/faq'
import { Link } from 'react-router'

const trades = [
  'Electricians and electrical shops',
  'AC installation, repair and AMC',
  'Plumbers and plumbing contractors',
  'Interior fit-out teams',
  'Appliance repair',
  'On-site installation and technical service',
]

const facts = [
  ['Payments', 'NutBold records UPI, cash and bank. It does not collect or settle money.'],
  ['GST', 'You remain responsible for GST compliance. No GSTR filing, IRN or e-invoicing.'],
  ['ITR', 'Working-paper PDF for your CA. Not electronic filing.'],
  ['WhatsApp', 'Opens on the device. PDFs are shared separately.'],
  ['Voice', 'Assistant information leaves the device and is processed by Groq.'],
  ['Platform', 'Sign up in the browser at app.nutbold.com. Android is the field app. iOS is not the launch store.'],
]

export function Home() {
  return (
    <>
      <Seo path="/" />

      <section className="grain relative overflow-hidden text-white mesh-hero">
        <div className="relative mx-auto grid max-w-6xl items-end gap-12 px-5 pb-20 pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:pt-28">
          <div>
            <p className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.22em] text-brand-soft ring-1 ring-white/15">
              NutBold 1.1.0 · Android
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.4rem,5.4vw,4.6rem)] leading-[1.05] tracking-tight">
              Run the shop from the site. Quotes, jobs, GST invoices, WhatsApp.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
              NutBold is field service software for Indian trades. Draft a quote by voice, send it on
              WhatsApp, convert it to a job, invoice with GSTIN, and record UPI or cash.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <SignupButton kind="light" label="Sign up free" location="home-hero" />
              <LoginButton location="home-hero" />
            </div>
            <p className="mt-4 text-sm text-white/65">
              14-day trial. No credit card. The same account opens on Android.{' '}
              <Link to={routes.join} className="font-semibold text-white underline-offset-4 hover:underline">
                Joining a team?
              </Link>
            </p>
          </div>
          <div className="relative">
            <div className="pointer-events-none absolute -left-6 top-8 hidden opacity-80 lg:block">
              <div className="origin-top scale-[0.62]">
                <WelcomeScreen />
              </div>
            </div>
            <div className="relative z-10 lg:ml-20">
              <HomeScreen />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">
            What NutBold is
          </p>
          <p className="mt-3 max-w-3xl font-serif text-3xl leading-snug md:text-4xl">
            A field-service shop for Indian trades. Sign in on the web, and take the same account
            to the site on Android. Not an ERP, and not a marketplace.
          </p>
          <p className="mt-4 max-w-2xl leading-7 text-muted">
            Built for shop owners who send technicians to customer locations: electricians, AC
            businesses, plumbers, interior fit-out and appliance repair.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <Reveal>
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">The problem</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">
            The shop is on the site. The books are in the office.
          </h2>
          <p className="mt-4 max-w-2xl text-[16px] leading-7 text-muted">
            Indian field-service businesses still run on WhatsApp, paper registers, Excel and memory.
            Quotes look unprofessional. Follow-ups vanish. Technicians are hard to assign. GST
            documents take too long. Payments live in a notebook.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            ['WhatsApp chaos', 'Requirements, photos and prices scattered across chats.'],
            ['Paper GST', 'Invoices written by hand or in Word, then printed late.'],
            ['No visit record', 'Who went, who signed, what was paid — reconstructed later.'],
          ].map(([t, b]) => (
            <Reveal key={t}>
              <article className="surface-card h-full p-6">
                <div className="mb-4 h-1 w-10 rounded-full bg-brand" />
                <h3 className="font-serif text-2xl">{t}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{b}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mesh-hero py-20 text-white">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand-soft">
            The connected loop
          </p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">From enquiry to receipt, on one phone.</h2>
          <p className="mt-4 max-w-2xl leading-7 text-white/70">
            Client → quote → WhatsApp → job → visit → customer sign-off → GST invoice → payment
            record → receipt.
          </p>
          <div className="mt-12 text-ink">
            <div className="rounded-[28px] bg-cream/95 p-6 ring-1 ring-white/20 md:p-10">
              <Workflow />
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
            <h2 className="mt-3 font-serif text-4xl">Prepare quotations by voice.</h2>
            <p className="mt-4 leading-7 text-muted">
              Speak requirements in Indian languages. Groq processes the information off-device and
              NutBold drafts a structured quotation. Catalog rates populate the lines.
            </p>
            <p className="mt-4 text-sm leading-6 text-muted">
              The assistant helps you write faster. It does not independently decide accurate
              business prices.
            </p>
            <Link to={routes.features} className="mt-6 inline-block text-sm font-semibold text-electric-dark">
              See how features work together →
            </Link>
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
              Tax invoices that look like they belong to a serious shop.
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted">
              GSTIN, PAN, HSN, CGST, SGST or IGST, amount in words, in-app preview. Classic GST,
              Navy and Saffron layouts. Files named like Quote-42-Shop.pdf — not a generic
              NutBold.pdf. You remain responsible for GST you issue.
            </p>
          </Reveal>
          <GstPapers />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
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
                <li key={r} className="grid grid-cols-[140px_1fr] gap-4 py-4">
                  <p className="font-semibold">{r}</p>
                  <p className="text-sm leading-6 text-muted">{b}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">Trades</p>
            <h2 className="mt-3 font-serif text-4xl">Built for people who go to the site.</h2>
            <ul className="mt-8">
              <li className="border-b border-line py-3 font-serif text-2xl">
                <Link to={routes.forElectricians}>Electricians and electrical shops</Link>
              </li>
              <li className="border-b border-line py-3 font-serif text-2xl">
                <Link to={routes.forAc}>AC installation, repair and AMC</Link>
              </li>
              <li className="border-b border-line py-3 font-serif text-2xl">
                <Link to={routes.forPlumbers}>Plumbers and plumbing contractors</Link>
              </li>
              {trades.slice(3).map((t) => (
                <li key={t} className="border-b border-line py-3 font-serif text-2xl">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm">
              <Link className="text-electric-dark" to={routes.guides}>
                Read the shop guides →
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="mesh-hero py-20 text-white">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand-soft">
            Straight facts
          </p>
          <h2 className="mt-3 font-serif text-4xl">Trust is being precise.</h2>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 md:grid-cols-2">
            {facts.map(([dt, dd]) => (
              <div key={dt} className="bg-ink-soft/90 p-6">
                <dt className="text-sm font-semibold">{dt}</dt>
                <dd className="mt-2 text-sm leading-6 text-white/70">{dd}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-white/55">
            Paid subscription plans are not final. Privacy and terms are public. Account deletion is
            in the app.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 lg:px-8">
        <h2 className="font-serif text-4xl">Straight answers</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-line bg-white/70 px-4 py-3">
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

      <section className="px-5 pb-24 lg:px-8">
        <div className="cta-band mx-auto max-w-6xl overflow-hidden rounded-[32px] px-8 py-14 text-white md:px-14">
          <h2 className="font-serif text-4xl md:text-5xl">
            Start the 14-day trial. Run the shop from the site.
          </h2>
          <p className="mt-4 max-w-xl text-white/85">
            Create the shop in the browser, or log in if you already have one. No credit card. The
            Android app uses the same account.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SignupButton kind="light" label="Sign up free" location="home-footer" />
            <LoginButton location="home-footer" />
          </div>
        </div>
      </section>
    </>
  )
}
