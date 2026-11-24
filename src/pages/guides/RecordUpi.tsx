import { ArticleLayout } from '@/components/content/ArticleLayout'
import { routes } from '@/config/site'
import { pageByPath } from '@/seo/catalog'
import { Link } from 'react-router'

export function RecordUpi() {
  const page = pageByPath('/guides/record-upi-without-collecting-it')!
  return (
    <ArticleLayout
      page={page}
      lede="Customers pay in GPay, PhonePe, cash or a bank transfer. The business still needs a book entry and a receipt. Those are not the same as collecting the money."
      related={[
        { to: routes.pricing, label: 'Trial and pricing' },
        { to: '/guides/gst-invoice-for-electricians', label: 'GST invoices' },
        { to: routes.features, label: 'Payments in NutBold' },
      ]}
    >
      <p>
        Many products blur “UPI” into “we take the payment”. For a small Indian service business, the
        money already has a path: the owner&apos;s UPI ID, a QR in the van, or the business current
        account. The software problem is the record.
      </p>
      <h2>Recording versus collecting</h2>
      <p>
        Recording means: this invoice, this amount, this method, this date, this reference.
        Collecting means: the software sits in the money path, settles into a merchant account, and
        pays the business later. NutBold records UPI, cash and bank. It does not collect UPI and does
        not settle payments.
      </p>
      <h2>A receipt is not a tax invoice</h2>
      <p>
        After a payment is recorded, a receipt PDF is useful for the customer. It is
        computer-generated proof of the book entry. The tax invoice is the GST document. Mixing them
        confuses buyers and CAs.
      </p>
      <h2>Due dates and overdue</h2>
      <p>
        If the invoice has a due date, the status should become overdue by itself after that date.
        Chasing collections from memory is how outstanding sits in a notebook and never in the
        month&apos;s picture.
      </p>
      <h2>What to tell the customer</h2>
      <p>
        “Pay on this UPI / cash to the technician / NEFT to this account. We will mark it against
        invoice INV/26-27/0042.” That sentence is honest. It does not require the business to become a
        payment gateway.
      </p>
      <p>
        Start the <Link to={routes.pricing}>14-day trial</Link> if you want that record on Android.
      </p>
    </ArticleLayout>
  )
}
