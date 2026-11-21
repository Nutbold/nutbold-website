import { TradePage } from '@/components/content/TradePage'
import { routes } from '@/config/site'
import { pageByPath } from '@/seo/catalog'

export function SolarInstallers() {
  return (
    <TradePage
      page={pageByPath('/for/solar-installers')!}
      h1="Field service software for rooftop solar installers"
      lede="A solar sale is a survey, a quotation, an install crew on a roof and years of cleaning visits. NutBold keeps each of those on one job, from the first site photo to the GST tax invoice."
      jobs={[
        'Rooftop site surveys with photos',
        'On-grid and hybrid system installs',
        'Inverter and battery replacement',
        'Panel cleaning and service AMC',
      ]}
      more={[
        { to: '/guides/gst-quotation-format', label: 'GST quotation format' },
        { to: '/guides/amc-contracts-for-service-businesses', label: 'Running AMC contracts' },
        { to: routes.forElectricians, label: 'For electricians' },
      ]}
    >
      <h2>Survey first, quote from the roof</h2>
      <p>
        Take shadow, structure and meter photos at the survey and keep them on the client record.
        Then build the quotation line by line: panels, inverter, mounting structure, DC and AC
        cabling, earthing, labour. Catalog rates fill the amounts, and NutBold opens WhatsApp with
        the quote message so you share the PDF while the customer still remembers the visit.
      </p>
      <h2>Install day is a job, not a phone call</h2>
      <p>
        Convert the approved quote into a job, assign the crew lead, and schedule the install. When
        the system is commissioned, the customer signs on the phone and the photos stay with the
        job. The tax invoice is raised from the same numbers, with GSTIN, HSN/SAC and the CGST/SGST
        or IGST split.
      </p>
      <h2>Cleaning AMC is where repeat revenue lives</h2>
      <p>
        Dust cuts generation, and customers notice. Put the cleaning AMC on the calendar as
        recurring visits so every round is assigned, done and signed. Record UPI or cash against the
        invoice; the money still moves in GPay, PhonePe or the bank.
      </p>
    </TradePage>
  )
}
