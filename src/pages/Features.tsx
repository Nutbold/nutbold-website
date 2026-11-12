import { GstPapers } from '@/components/GstPapers'
import { Seo } from '@/components/Seo'
import { Workflow } from '@/components/Workflow'
import { DeviceStage } from '@/components/device/Phone'
import {
  InvoiceScreen,
  JobsScreen,
  PaymentScreen,
  QuoteScreen,
  ReportsScreen,
  SignOffScreen,
  TeamScreen,
  VoiceScreen,
  WelcomeScreen,
} from '@/components/device/screens'
import { LoginButton, SignupButton } from '@/components/ui/Buttons'
import { Reveal } from '@/components/ui/Reveal'
import { routes } from '@/config/site'
import { Link } from 'react-router'
import type { ReactNode } from 'react'

function Feature({
  kicker,
  title,
  children,
  screen,
  invert = false,
}: {
  kicker: string
  title: string
  children: ReactNode
  screen: ReactNode
  invert?: boolean
}) {
  return (
    <section className={invert ? 'bg-paper' : 'bg-cream'}>
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-16 lg:grid-cols-[minmax(0,1fr)_288px] lg:gap-12 lg:px-8">
        <Reveal>
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">{kicker}</p>
          <h2 className="mt-3 font-serif text-4xl">{title}</h2>
          <div className="mt-4 space-y-3 text-[15px] leading-7 text-muted">{children}</div>
        </Reveal>
        <DeviceStage className="hidden lg:block lg:justify-self-end">{screen}</DeviceStage>
      </div>
    </section>
  )
}

export function Features() {
  return (
    <>
      <Seo path="/features" />
      <header className="page-hero border-b border-line px-5 pb-16 pt-28 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">
            Product · NutBold 1.1.0
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
            Nine connected tools. One shop loop.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
            Features are not a menu of apps. They are the path from a customer enquiry to a signed
            visit, a GST invoice and a payment record.
          </p>
        </div>
      </header>

      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">
            With you from start to end
          </p>
          <h2 className="mt-3 font-serif text-4xl">Enquiry to receipt, on one account.</h2>
          <div className="mt-10">
            <Workflow />
          </div>
        </div>
      </section>

      <Feature kicker="01 · Voice" title="Prepare quotations by voice." screen={<VoiceScreen />}>
        <p>
          Speak in Indian languages. Groq drafts a quotation off-device. Catalog rates fill line
          items so they are not ₹0.
        </p>
        <p>
          Use it when you are still at the site and do not want to type every particular. It helps
          you draft. It does not set your shop’s prices.
        </p>
      </Feature>

      <Feature kicker="02 · Quotations" title="Quotes a customer can take seriously." screen={<QuoteScreen />} invert>
        <p>
          Multiple line items, pricing, GST, validity, follow-up, declined and expired statuses,
          duplicate, convert to a job or invoice.
        </p>
        <p>
          WhatsApp opens with a Namaste message using the quote number and amount. Share the PDF
          from the phone separately.
        </p>
      </Feature>

      <Feature kicker="03 · Jobs" title="See who is on which site." screen={<JobsScreen />}>
        <p>
          Assign a technician, schedule on the calendar, complete visits, keep photographs.
          Recurring AMC visits are supported in the 1.1.0 app.
        </p>
        <p>The owner keeps visibility without standing in the office all day.</p>
      </Feature>

      <Feature kicker="04 · Sign-off" title="The visit ends with a signature." screen={<SignOffScreen />} invert>
        <p>
          Customer sign-off is part of completing the visit — not a later WhatsApp “ok”. Job
          photographs stay with the job.
        </p>
      </Feature>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">
            05 · GST documents
          </p>
          <h2 className="mt-3 font-serif text-4xl">Classic GST, Navy and Saffron.</h2>
          <p className="mt-4 max-w-2xl leading-7 text-muted">
            Tax invoice and quotation PDFs with GSTIN, PAN, HSN, CGST/SGST or IGST, amount in words,
            and in-app preview. Professional filenames. Shop logo and financial-year numbering
            (for example INV/26-27/0042) are in the current 1.1.0 codebase under Business Settings.
          </p>
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-[minmax(240px,320px)_1fr]">
            <DeviceStage className="hidden lg:block">
              <InvoiceScreen />
            </DeviceStage>
            <GstPapers />
          </div>
        </div>
      </section>

      <Feature kicker="06 · Payments" title="Record the money. Do not pretend to collect it." screen={<PaymentScreen />} invert>
        <p>
          Record UPI, cash or bank. Generate a receipt PDF. Track invoice due dates. Overdue status
          marks itself after the due date.
        </p>
        <p>
          NutBold does not collect UPI, does not settle payments, and a receipt is not a tax invoice.
        </p>
      </Feature>

      <Feature kicker="07 · Team" title="The owner decides who is in the shop." screen={<TeamScreen />}>
        <p>
          Owner-controlled invitations for Admin, Supervisor / Manager, and Technician / Worker.
          Password reset. Roles limit invoice and GST access.
        </p>
      </Feature>

      <Feature kicker="08 · Reports" title="A working paper for the CA." screen={<ReportsScreen />} invert>
        <p>
          ITR working-paper PDF from the shop books. It is not an e-filed ITR, not a government
          form, and not GSTR.
        </p>
      </Feature>

      <Feature kicker="09 · Trust" title="Privacy, terms, and a delete path." screen={<WelcomeScreen />}>
        <p>
          Public <Link to={routes.privacy}>privacy policy</Link>,{' '}
          <Link to={routes.terms}>terms of service</Link>, and{' '}
          <Link to={routes.deleteAccount}>account deletion</Link>. In the app: Profile → Delete
          account.
        </p>
        <p>We do not sell data. We do not use client lists for advertising.</p>
      </Feature>

      <section className="px-5 py-16 lg:px-8">
        <div className="cta-band mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 rounded-[28px] px-8 py-10 text-white">
          <div>
            <h2 className="font-serif text-3xl">Open the shop in the browser.</h2>
            <p className="mt-2 text-sm text-white/70">Start the 14-day trial, or log in. No credit card.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SignupButton kind="light" label="Start free trial" location="features-footer" />
            <LoginButton location="features-footer" />
          </div>
        </div>
      </section>
    </>
  )
}
