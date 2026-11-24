import { TradePage } from '@/components/content/TradePage'
import { routes } from '@/config/site'
import { pageByPath } from '@/seo/catalog'

export function ApplianceRepair() {
  return (
    <TradePage
      page={pageByPath('/for/appliance-repair')!}
      h1="Service-call software for home appliance repair businesses"
      lede="Fridge, washing machine, microwave and chimney repairs happen at the customer’s home. NutBold turns each call into a job card with a technician, a visit, a signature and a GST bill."
      jobs={[
        'Refrigerator and deep-freezer repair',
        'Washing machine and dryer service',
        'Microwave, chimney and kitchen appliance calls',
        'Installation and demo visits',
      ]}
      more={[
        { to: '/guides/job-cards-and-site-visits', label: 'Job cards and sign-off' },
        { to: '/guides/gst-quotation-format', label: 'GST quotation format' },
        { to: routes.forAc, label: 'For AC technicians' },
      ]}
    >
      <h2>Every call becomes a job card</h2>
      <p>
        Log the customer, address and complaint, then assign the technician and schedule the visit.
        The office can see which calls are open, in progress or waiting for an invoice, without
        ringing the technician.
      </p>
      <h2>Estimate before you open it up</h2>
      <p>
        When a part is needed, send a quick quotation on WhatsApp with parts and labour as separate
        lines. Once the customer agrees, the same lines move to the job and then to the tax invoice.
      </p>
      <h2>Close the visit properly</h2>
      <p>
        Photos of the fault and the fix, the customer’s signature, and a GST invoice with HSN/SAC
        and the tax split. Record UPI or cash when the customer pays at the door.
      </p>
    </TradePage>
  )
}
