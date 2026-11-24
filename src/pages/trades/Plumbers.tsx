import { TradePage } from '@/components/content/TradePage'
import { routes } from '@/config/site'
import { pageByPath } from '@/seo/catalog'

export function Plumbers() {
  return (
    <TradePage
      page={pageByPath('/for/plumbers')!}
      h1="Quotations, visits and GST invoices for plumbing contractors"
      lede="Leak calls and bathroom renovations do not wait for a desktop. NutBold is field service software for plumbing businesses that quote, send people and invoice from the site."
      jobs={[
        'Leak detection and emergency calls',
        'Bathroom and kitchen plumbing',
        'Concealed piping before tiling',
        'Water-line and pump work for small buildings',
      ]}
      more={[
        { to: '/guides/whatsapp-quotations-for-service-shops', label: 'WhatsApp quotation guide' },
        { to: '/guides/job-cards-and-site-visits', label: 'Job cards and sign-off' },
        { to: routes.forElectricians, label: 'For electricians' },
      ]}
    >
      <h2>Plumbing work is messy. The record should not be.</h2>
      <p>
        A leak quotation changes when the slab is opened. Duplicate the quote, adjust lines, and
        keep validity dates. When the customer confirms on WhatsApp, convert to a job so the
        technician is not working from a screenshot.
      </p>
      <h2>Photographs and sign-off</h2>
      <p>
        Before-and-after photographs on the job card matter when tiles go back on. Customer sign-off
        closes the visit. The GST invoice can then follow the agreed lines instead of a remembered
        number.
      </p>
      <h2>GST for plumbing services</h2>
      <p>
        Registered plumbing contractors issue tax invoices with GSTIN and the correct intra- or
        inter-state split. NutBold prints those fields. You and your CA remain responsible for
        rates and filing. The app does not file GSTR.
      </p>
    </TradePage>
  )
}
