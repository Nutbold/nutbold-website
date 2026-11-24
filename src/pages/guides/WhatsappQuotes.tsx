import { ArticleLayout } from '@/components/content/ArticleLayout'
import { routes } from '@/config/site'
import { pageByPath } from '@/seo/catalog'
import { Link } from 'react-router'

export function WhatsappQuotes() {
  const page = pageByPath('/guides/whatsapp-quotations-for-service-shops')!
  return (
    <ArticleLayout
      page={page}
      lede="WhatsApp is how Indian customers approve work. The quotation still needs a number, a total, a validity date and a PDF the business can find later."
      related={[
        { to: routes.features, label: 'NutBold quotations and WhatsApp' },
        { to: '/guides/job-cards-and-site-visits', label: 'Job cards after the quote' },
        { to: routes.forPlumbers, label: 'For plumbers' },
      ]}
    >
      <p>
        A typical message is still “bhai, estimate bhejo”. The business replies with a photo of a
        notebook or a loosely typed list. When the customer says haan two weeks later, nobody is
        sure which total was agreed.
      </p>
      <h2>What a usable WhatsApp quotation contains</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>The business name</li>
        <li>A quotation number the business can search</li>
        <li>The amount, including how GST is shown</li>
        <li>A validity date</li>
        <li>A request to confirm</li>
      </ul>
      <p>
        NutBold prepares a Namaste message of that kind and opens the customer chat on the device.
        Example shape: “Namaste Amit. Sharma Electricals sent you Quote #42 for ₹21,122. Valid until
        18 Nov. Please reply to confirm.”
      </p>
      <h2>PDFs do not attach through a WhatsApp link</h2>
      <p>
        A wa.me link can carry text. It cannot attach a file. Any product that implies the PDF flies
        into WhatsApp automatically from a link is describing something WhatsApp does not allow.
        Share the quotation PDF separately from the phone after the chat opens.
      </p>
      <h2>Follow-up is a date, not a feeling</h2>
      <p>
        Unanswered quotes should surface again. A follow-up message can be polite and specific —
        quote number, amount, ask for a yes so the visit can be scheduled. Declined and expired
        statuses stop the business from chasing dead work.
      </p>
      <h2>After “haan”</h2>
      <p>
        Convert the quotation to a job instead of creating a new card from memory. That is how the
        GST invoice later matches what the customer approved. Continue with{' '}
        <Link to="/guides/job-cards-and-site-visits">job cards and sign-off</Link>.
      </p>
    </ArticleLayout>
  )
}
