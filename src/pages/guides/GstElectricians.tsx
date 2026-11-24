import { ArticleLayout } from '@/components/content/ArticleLayout'
import { routes } from '@/config/site'
import { pageByPath } from '@/seo/catalog'
import { Link } from 'react-router'

export function GstElectricians() {
  const page = pageByPath('/guides/gst-invoice-for-electricians')!
  return (
    <ArticleLayout
      page={page}
      lede="A GST tax invoice for electrical work is a legal document the business issues. Software can format it. The electrician remains responsible for what it says."
      related={[
        { to: routes.forElectricians, label: 'NutBold for electricians' },
        { to: '/guides/field-service-software-india', label: 'Choosing field service software' },
        { to: routes.features, label: 'GST document layouts in NutBold' },
      ]}
    >
      <p>
        Customers — especially builders and offices — ask for a GST invoice, not a handwritten
        chit. Electricians who are registered need a tax invoice that a buyer can book. This guide
        is operational, not tax advice. Confirm rates, HSN/SAC and registration with your CA.
      </p>
      <h2>What the document should show</h2>
      <p>A professional tax invoice for electrical services typically includes:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>The words “Tax Invoice”</li>
        <li>Supplier name, address, GSTIN and usually PAN</li>
        <li>Invoice number and date — many businesses use a financial-year series such as INV/26-27/0042</li>
        <li>Buyer name and GSTIN when the buyer is registered</li>
        <li>Description of work, quantity and taxable value</li>
        <li>HSN or SAC on the lines you choose to show</li>
        <li>CGST and SGST for intra-state supply, or IGST for inter-state supply</li>
        <li>Total and amount in words</li>
      </ul>
      <h2>CGST/SGST versus IGST</h2>
      <p>
        If your business and the site are in the same state, the invoice usually splits GST into CGST and
        SGST. If the supply is inter-state, IGST applies instead. Software can print either split.
        Place of supply is still a legal judgement for the business, not a feature slogan.
      </p>
      <h2>What a GST invoice app should not pretend to do</h2>
      <p>
        Generating a PDF is not GSTR filing. It is not IRN generation. It is not e-invoicing. Those
        are separate government processes. NutBold creates tax invoice and quotation PDFs with GSTIN,
        PAN, HSN, tax split and amount in words. It does not file GSTR, issue IRN or generate
        e-invoices.
      </p>
      <h2>From site work to invoice</h2>
      <p>
        The clean path is: quote the DB or wiring job, get a WhatsApp confirmation, convert the quote
        to a job, complete the visit with sign-off, then raise the tax invoice from the same numbers.
        Retyping the job into Tally or Word at midnight is how lines go missing.
      </p>
      <p>
        NutBold&apos;s Classic GST, Navy and Saffron layouts are previewed in the app. Filenames look
        like Invoice-INV-26-27-0042-Sharma-Electricals.pdf. See{' '}
        <Link to={routes.forElectricians}>how electricians use NutBold</Link>.
      </p>
    </ArticleLayout>
  )
}
