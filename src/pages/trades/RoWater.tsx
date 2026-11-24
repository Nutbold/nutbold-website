import { TradePage } from '@/components/content/TradePage'
import { routes } from '@/config/site'
import { pageByPath } from '@/seo/catalog'

export function RoWater() {
  return (
    <TradePage
      page={pageByPath('/for/ro-water-purifier')!}
      h1="Service calls and filter-change AMC for RO and water purifier businesses"
      lede="An RO customer is worth more over three years of filter changes than on the day of the install. NutBold keeps installs, service calls and AMC visits on one business account."
      jobs={[
        'RO and UV purifier installation',
        'Filter and membrane replacement',
        'Leak, pump and low-flow service calls',
        'Yearly service AMC',
      ]}
      more={[
        { to: '/guides/amc-contracts-for-service-businesses', label: 'Running AMC contracts' },
        { to: '/guides/record-upi-without-collecting-it', label: 'Recording UPI at the door' },
        { to: routes.forPlumbers, label: 'For plumbers' },
      ]}
    >
      <h2>From enquiry to install</h2>
      <p>
        Capture the customer and address, quote the unit, installation and any extra fittings, and
        send the quotation on WhatsApp. Convert the approved quote to a job and assign the
        technician.
      </p>
      <h2>Service calls the owner can see</h2>
      <p>
        Every call is a job with a status, so the owner can see what is open, who is on it and what
        is waiting for an invoice. The technician closes the visit with photos and a signature.
      </p>
      <h2>AMC that renews</h2>
      <p>
        Filter-change AMC is a series of recurring visits. When each one is scheduled and signed,
        renewal is an easy conversation. Raise the GST invoice and record UPI, cash or bank against
        it; the money still moves outside NutBold.
      </p>
    </TradePage>
  )
}
