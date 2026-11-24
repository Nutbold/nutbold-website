import { ArticleLayout } from '@/components/content/ArticleLayout'
import { routes } from '@/config/site'
import { pageByPath } from '@/seo/catalog'
import { Link } from 'react-router'

export function FieldServiceIndia() {
  const page = pageByPath('/guides/field-service-software-india')!
  return (
    <ArticleLayout
      page={page}
      lede="Indian field-service businesses do not need an ERP. They need a clear path from a customer enquiry to a signed visit and a GST document — usually from a phone."
      related={[
        { to: routes.features, label: 'NutBold features' },
        { to: routes.forElectricians, label: 'For electricians' },
        { to: '/guides/gst-invoice-for-electricians', label: 'GST invoices for electricians' },
      ]}
    >
      <p>
        Field service management software is a system for businesses that send technicians to customer
        locations. The work happens on site. The record of that work — who was sent, what was quoted,
        what was signed, and what was invoiced — has to survive after the van leaves.
      </p>
      <h2>What Indian businesses usually run today</h2>
      <p>
        Most electrical, plumbing, AC and appliance businesses still keep customers in a phone book or
        WhatsApp, write quotations in a notebook or Word, assign jobs by calling a technician, and
        raise GST invoices later in the office. AMC visits sit in someone&apos;s memory.
      </p>
      <p>
        That is not laziness. Laptops are awkward on a ladder. The problem is the trail: an
        unanswered quote, a visit without a signature, or a tax invoice that does not match the job.
      </p>
      <h2>How this differs from ERP, CRM and accounting software</h2>
      <p>
        A generic CRM stores leads. An accounting product stores ledgers. An ERP tries to run the
        whole company. Field service software for small businesses is narrower: client, quotation,
        job card, visit, invoice, payment record. If a product needs a desktop dashboard before a
        technician can finish a visit, it is usually the wrong shape for a two-to-fifteen-person
        business.
      </p>
      <h2>A practical checklist before you buy</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Can the owner create a quotation on a phone and open WhatsApp with the customer?</li>
        <li>Can a quotation become a job without retyping every line?</li>
        <li>Does the visit end with a customer sign-off and photographs?</li>
        <li>
          Does the GST invoice show GSTIN, HSN or SAC, and CGST/SGST or IGST — and is the business
          still responsible for what it issues?
        </li>
        <li>
          Does “UPI” mean the software records a payment, or does it claim to collect money? Those
          are different.
        </li>
        <li>Is Android the real working platform, or is the phone app an afterthought?</li>
      </ul>
      <h2>AMC is a calendar problem, not a slogan</h2>
      <p>
        Annual maintenance contracts only work if the next visit is scheduled. Software that only
        stores an AMC expiry date without a visit still leaves the business guessing. If you evaluate
        AMC management, ask whether recurring visits actually appear on the technician calendar.
      </p>
      <h2>Where NutBold sits</h2>
      <p>
        NutBold is field service software for Indian trades. Sign up and log in at app.nutbold.com,
        and use the same account on Android. It is not a marketplace and not a payment gateway. The
        loop is client → quote → WhatsApp → job → visit → sign-off → GST invoice → payment record.
        Voice drafts are processed off-device by Groq. Plans start at ₹299 a month plus GST after the
        14-day trial, which starts when you sign up.
      </p>
      <p>
        Read the <Link to={routes.features}>feature list</Link> and the{' '}
        <Link to="/guides/record-upi-without-collecting-it">payment-recording guide</Link> before you
        compare it with a web-first FSM suite.
      </p>
    </ArticleLayout>
  )
}
