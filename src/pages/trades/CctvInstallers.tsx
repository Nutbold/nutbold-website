import { TradePage } from '@/components/content/TradePage'
import { routes } from '@/config/site'
import { pageByPath } from '@/seo/catalog'

export function CctvInstallers() {
  return (
    <TradePage
      page={pageByPath('/for/cctv-installers')!}
      h1="Quotes, job cards and AMC for CCTV and security installers"
      lede="Camera jobs are won on a quick, clear quotation and kept on service. NutBold lets a CCTV business quote from the site, send it on WhatsApp, install with sign-off and run AMC visits."
      jobs={[
        'Home and shop CCTV installs',
        'Office and society camera systems',
        'Alarm, video door phone and access control',
        'Service calls and yearly AMC checks',
      ]}
      more={[
        { to: '/guides/whatsapp-quotations-for-service-shops', label: 'WhatsApp quotation guide' },
        { to: '/guides/job-cards-and-site-visits', label: 'Job cards and sign-off' },
        { to: routes.industries, label: 'All industries' },
      ]}
    >
      <h2>A camera quotation the customer understands</h2>
      <p>
        List each camera, the NVR or DVR, hard disk, cable, connectors and labour as separate lines.
        Catalog rates fill the amounts, HSN/SAC and the tax split are on the PDF, and the customer
        gets a Namaste message on WhatsApp with the quote number. You share the PDF from the phone.
      </p>
      <h2>Proof of install</h2>
      <p>
        Assign the technician, schedule the visit, and photograph camera positions and the recorder
        once it is mounted. The customer signs on the phone. If someone later asks why a corner is
        not covered, the record shows what was agreed and installed.
      </p>
      <h2>AMC and service calls</h2>
      <p>
        Societies and offices buy AMC. Recurring visits put every check on the technician calendar,
        and each visit closes with photos and a signature. Raise the GST invoice from the job and
        record the UPI or bank payment when it comes in.
      </p>
    </TradePage>
  )
}
