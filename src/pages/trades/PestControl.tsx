import { TradePage } from '@/components/content/TradePage'
import { routes } from '@/config/site'
import { pageByPath } from '@/seo/catalog'

export function PestControl() {
  return (
    <TradePage
      page={pageByPath('/for/pest-control')!}
      h1="Job sheets, AMC treatments and GST invoices for pest control"
      lede="Pest control is a contract business: a first treatment, then follow-ups every month or quarter. NutBold schedules those visits, keeps a signed job sheet for each and invoices with GST."
      jobs={[
        'General pest and cockroach treatment',
        'Termite (anti-termite) treatment',
        'Rodent and mosquito control',
        'Monthly and quarterly AMC for homes, offices and restaurants',
      ]}
      more={[
        { to: '/guides/amc-contracts-for-service-businesses', label: 'Running AMC contracts' },
        { to: '/guides/job-cards-and-site-visits', label: 'Job cards and sign-off' },
        { to: routes.industries, label: 'All industries' },
      ]}
    >
      <h2>Quote the treatment, then the contract</h2>
      <p>
        Inspect, then send a quotation for the treatment and the AMC on WhatsApp. Lines come from
        your service catalog, so the counter and the field quote the same rates. HSN/SAC and the GST
        split are on the PDF.
      </p>
      <h2>Every visit gets a job sheet</h2>
      <p>
        A restaurant or society will ask when you last came and what you did. Each visit records
        the technician, the area treated, photos and the customer signature with a timestamp. That
        is the job sheet, and it sits next to the invoice.
      </p>
      <h2>Recurring visits, not reminders</h2>
      <p>
        Set the AMC as recurring visits so the next treatment is already on the calendar and
        assigned. Supervisors see what is due; technicians see only their own jobs. Record UPI or
        cash against the invoice when the customer pays.
      </p>
    </TradePage>
  )
}
