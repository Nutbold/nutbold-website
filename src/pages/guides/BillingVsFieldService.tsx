import { ArticleLayout } from '@/components/content/ArticleLayout'
import { routes } from '@/config/site'
import { pageByPath } from '@/seo/catalog'
import { Link } from 'react-router'

export function BillingVsFieldService() {
  const page = pageByPath('/guides/billing-app-vs-field-service-app')!
  return (
    <ArticleLayout
      page={page}
      lede="Indian service businesses often start with a GST billing app, then find the hard part is not the bill — it is the quote, the technician and the visit before it."
      related={[
        { to: '/guides/field-service-software-india', label: 'What field service software should do' },
        { to: routes.industries, label: 'Trades NutBold is built for' },
        { to: routes.pricing, label: '14-day free trial' },
      ]}
    >
      <p>
        This is a category guide, not a feature-by-feature review. Products change; check each
        vendor’s current plans before you decide.
      </p>
      <h2>Two kinds of software</h2>
      <p>
        <strong>GST billing and accounting apps</strong> such as Vyapar and myBillBook are built
        around the counter: invoices, inventory, parties, payment reminders and reports. They suit
        shops that sell from stock and bill at the counter.
      </p>
      <p>
        <strong>Field service management (FSM) software</strong> is built around work done at the
        customer’s site: enquiries, quotations, scheduling technicians, visits, photos, customer
        sign-off and recurring maintenance. Jobber and ServiceTitan are well-known examples built
        mainly for North American contractors; Zoho FSM is Zoho’s field service product.
      </p>
      <h2>Questions that decide it</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Do you send people to sites, or do customers come to you?</li>
        <li>Do you need to know which technician is where today?</li>
        <li>Do you sell AMC with visits you must prove?</li>
        <li>Do quotations go out on WhatsApp in rupees, with GST split?</li>
        <li>Does the owner, the office and the technician each need a different view?</li>
      </ul>
      <p>
        If most answers are yes, a billing app alone will leave the job in WhatsApp threads and
        paper. If you mostly sell stock over the counter, a billing app may be all you need.
      </p>
      <h2>Where NutBold fits</h2>
      <p>
        NutBold is field service software made for Indian trades: voice-drafted GST quotations,
        WhatsApp follow-up, job cards and technician visits with sign-off, recurring AMC visits, GST
        tax invoices and UPI or cash payment records, with owner, admin, supervisor and technician
        roles. It does not run inventory, file GSTR or collect payments, so some businesses use it next
        to their accounting software.
      </p>
      <p>
        See <Link to={routes.features}>all features</Link> or start the{' '}
        <Link to={routes.pricing}>14-day free trial</Link>.
      </p>
    </ArticleLayout>
  )
}
