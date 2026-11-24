import { TradePage } from '@/components/content/TradePage'
import { routes } from '@/config/site'
import { pageByPath } from '@/seo/catalog'

export function AcTechnicians() {
  return (
    <TradePage
      page={pageByPath('/for/ac-technicians')!}
      h1="GST invoices and AMC visits for AC installation businesses"
      lede="Summer installs and yearly service are a calendar problem. NutBold lets an AC business quote a split, schedule the visit, collect sign-off and record UPI against a GST invoice."
      jobs={[
        'Split AC installation with copper piping',
        'Gas leak and PCB repair',
        'Deep-clean and service visits',
        '1-year and multi-year AMC rounds',
      ]}
      more={[
        { to: '/guides/job-cards-and-site-visits', label: 'Job cards, visits and AMC' },
        { to: '/guides/record-upi-without-collecting-it', label: 'Recording UPI honestly' },
        { to: routes.forPlumbers, label: 'For plumbers' },
      ]}
    >
      <h2>Voice on the site</h2>
      <p>
        At a first visit you can speak “two 1.5-ton splits, piping, outdoor stand, one-year AMC”.
        Groq drafts a structured quotation off-device. Catalog rates fill the lines. The assistant
        does not invent your prices.
      </p>
      <h2>AMC is a series of visits</h2>
      <p>
        Selling AMC and forgetting the next service is how renewals die. Recurring visits belong on
        the technician calendar. After each service, sign-off and photographs stay on the job.
      </p>
      <h2>Payment in the heat of handover</h2>
      <p>
        Customers often pay UPI when the indoor unit cools. Record that payment against the invoice.
        Money still moves in GPay or PhonePe. The receipt is not the tax invoice.
      </p>
    </TradePage>
  )
}
