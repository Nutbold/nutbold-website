import { ArticleLayout } from '@/components/content/ArticleLayout'
import { routes } from '@/config/site'
import { pageByPath } from '@/seo/catalog'
import { Link } from 'react-router'

export function QuotationFormat() {
  const page = pageByPath('/guides/gst-quotation-format')!
  return (
    <ArticleLayout
      page={page}
      lede="A quotation is the first document a customer sees from your business. In India it usually travels on WhatsApp and is compared line by line with two other quotes."
      related={[
        { to: '/guides/whatsapp-quotations-for-service-shops', label: 'Sending quotations on WhatsApp' },
        { to: '/guides/gst-invoice-for-electricians', label: 'GST invoice checklist' },
        { to: routes.features, label: 'Quotation layouts in NutBold' },
      ]}
    >
      <p>
        A quotation (also called an estimate or proforma) is an offer, not a tax invoice. It does
        not create a GST liability by itself. It still needs to show tax clearly, because the
        customer compares the total. This is an operational guide, not tax advice.
      </p>
      <h2>The format, top to bottom</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>The word “Quotation” and a quotation number, for example QT-0042</li>
        <li>Date and how long the price is valid, for example 15 days</li>
        <li>Your business name, address, phone, GSTIN and PAN</li>
        <li>Customer name, site address and GSTIN if they are registered</li>
        <li>Line items: description, quantity, unit, rate and amount</li>
        <li>HSN for goods or SAC for services on each line</li>
        <li>Taxable value, then CGST and SGST (same state) or IGST (other state)</li>
        <li>Grand total and the amount in words</li>
        <li>Terms: advance, payment timing, what is excluded, warranty</li>
      </ul>
      <h2>Lines that win the job</h2>
      <p>
        Split materials and labour. “Split AC install × 2” and “Copper piping 5 m” are easier to
        accept than one lump sum, and they move cleanly to the job card and the tax invoice later.
        Use the same rates every time from a catalog, so two people on your team do not quote two
        prices.
      </p>
      <h2>Quotation versus tax invoice</h2>
      <p>
        The quotation is what you offer. The tax invoice is what you bill after supply, with its
        own invoice series such as INV/26-27/0042. Do not reuse the quotation number as the invoice
        number.
      </p>
      <h2>Sending it</h2>
      <p>
        Most customers want it on WhatsApp. A chat link can open the conversation with a message
        but cannot attach a file, so share the PDF from the phone. Follow up on day two or three if
        there is no reply.
      </p>
      <p>
        NutBold drafts GST quotations by voice or text, fills lines from your catalog and opens
        WhatsApp with the quote message. <Link to={routes.pricing}>Try it free for 14 days</Link>.
      </p>
    </ArticleLayout>
  )
}
