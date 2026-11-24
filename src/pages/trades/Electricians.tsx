import { TradePage } from '@/components/content/TradePage'
import { routes } from '@/config/site'
import { pageByPath } from '@/seo/catalog'

export function Electricians() {
  return (
    <TradePage
      page={pageByPath('/for/electricians')!}
      h1="A job card and GST invoice app for electrical businesses"
      lede="Wiring, DBs, fault-finding and fit-out are site work. NutBold keeps the quote, the technician, the signature and the tax invoice on one Android phone."
      jobs={[
        'New point and DB work in flats',
        'Office fit-out and panel work',
        'Breakdown calls and earthing',
        'Lighting and modular switches for interiors',
      ]}
      more={[
        { to: '/guides/gst-invoice-for-electricians', label: 'GST invoice guide for electricians' },
        { to: routes.features, label: 'All features' },
        { to: routes.forPlumbers, label: 'For plumbers' },
      ]}
    >
      <h2>The electrical job loop</h2>
      <p>
        A builder asks for a quotation on WhatsApp. You speak the points and DB lines, or type them.
        Catalog rates fill amounts so lines are not ₹0. You send a Namaste message, share the PDF
        from the phone, convert the approved quote to a job, assign the wireman, collect sign-off
        and raise a GST tax invoice with GSTIN, HSN and CGST/SGST or IGST.
      </p>
      <h2>Why this is not a generic GST billing app</h2>
      <p>
        Billing-only apps stop at the PDF. Electrical businesses also need technician assignment and a
        visit record. A GST invoice without a signed job is how arguments start after the false
        ceiling is closed.
      </p>
      <h2>Roles</h2>
      <p>
        The owner keeps GST and invoices. A supervisor can run quotations and field work. The
        technician only sees assigned jobs. That matches how many electrical contractors already
        split the counter and the site.
      </p>
    </TradePage>
  )
}
