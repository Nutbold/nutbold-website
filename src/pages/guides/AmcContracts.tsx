import { ArticleLayout } from '@/components/content/ArticleLayout'
import { routes } from '@/config/site'
import { pageByPath } from '@/seo/catalog'
import { Link } from 'react-router'

export function AmcContracts() {
  const page = pageByPath('/guides/amc-contracts-for-service-businesses')!
  return (
    <ArticleLayout
      page={page}
      lede="An annual maintenance contract is a promise of future visits. Most AMC trouble in Indian service businesses is not the price — it is a missed visit nobody can prove happened."
      related={[
        { to: routes.forAc, label: 'AC AMC visits in NutBold' },
        { to: '/for/pest-control', label: 'Pest control AMC' },
        { to: '/guides/job-cards-and-site-visits', label: 'Job cards and sign-off' },
      ]}
    >
      <p>
        AC servicing, RO filter changes, pest control treatments, CCTV checks, solar panel cleaning
        and lift or generator maintenance are all sold as AMC. The paperwork differs by trade; the
        operating problem is the same. This guide is operational, not legal or tax advice.
      </p>
      <h2>What an AMC should state</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Customer, site address and the equipment or area covered</li>
        <li>Start and end date of the contract</li>
        <li>Number of visits and how often — monthly, quarterly, twice a year</li>
        <li>What a visit includes, and what is charged extra (parts, gas, chemicals)</li>
        <li>Response time for breakdown calls, if you promise one</li>
        <li>Contract value, GST and payment terms</li>
      </ul>
      <h2>Schedule every visit on day one</h2>
      <p>
        A reminder in someone’s phone is not a schedule. When the contract starts, put every visit
        on the technician calendar as recurring visits. The supervisor can see what is due this week,
        and nothing depends on one person remembering.
      </p>
      <h2>Proof of service</h2>
      <p>
        Each visit should end with photos and the customer’s signature with a timestamp. When a
        society secretary or restaurant manager asks whether the last service happened, you show
        the record instead of arguing.
      </p>
      <h2>Renewals and GST</h2>
      <p>
        A customer who saw every visit done renews. Invoice the AMC as a tax invoice with your
        GSTIN, the SAC for the service and the CGST/SGST or IGST split, and record UPI or bank
        payments against it. Confirm the rate and the timing of tax with your CA.
      </p>
      <p>
        NutBold runs AMC as recurring visits with sign-off, next to quotations, jobs and GST
        invoices. See <Link to={routes.features}>the features</Link> or the{' '}
        <Link to={routes.industries}>trades it is built for</Link>.
      </p>
    </ArticleLayout>
  )
}
