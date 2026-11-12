import { ArticleLayout } from '@/components/content/ArticleLayout'
import { routes } from '@/config/site'
import { pageByPath } from '@/seo/catalog'
import { Link } from 'react-router'

export function JobCards() {
  const page = pageByPath('/guides/job-cards-and-site-visits')!
  return (
    <ArticleLayout
      page={page}
      lede="A job card is the shop’s memory of a site visit. If it only exists in a WhatsApp thread, the owner cannot answer “who went, who signed, and is it invoiced?”"
      related={[
        { to: routes.forAc, label: 'AC visits and AMC' },
        { to: '/guides/whatsapp-quotations-for-service-shops', label: 'WhatsApp quotations' },
        { to: routes.features, label: 'Jobs and visits in NutBold' },
      ]}
    >
      <p>
        Technician scheduling is not a Gantt chart. It is: this person, this address, this morning,
        this job number. The calendar is useful only if the visit can be completed with evidence.
      </p>
      <h2>What belongs on the job card</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Job number and title</li>
        <li>Customer and site</li>
        <li>Assigned technician</li>
        <li>Scheduled date and time</li>
        <li>Status — unscheduled, scheduled, in progress, complete, invoiced</li>
        <li>Photographs</li>
        <li>Customer sign-off when the visit is done</li>
      </ul>
      <h2>Sign-off is the end of the visit</h2>
      <p>
        A thumbs-up on WhatsApp is easy to dispute. A signature with a timestamp on the visit is
        harder to argue with — for the shop and for the customer. The visit is not finished until
        that record exists.
      </p>
      <h2>Roles keep the office and the site from colliding</h2>
      <p>
        Owners see invoices and GST. Supervisors can run quotations and field work without invoice
        access. Technicians see assigned jobs, visits and sign-off. That split is how a shop scales
        past one person without giving every helper the books.
      </p>
      <h2>AMC visits</h2>
      <p>
        Recurring AMC is a series of visits, not a single job title. If you sell yearly AC or RO
        service, the next date should already be on the calendar when the current visit is marked
        complete.
      </p>
      <p>
        NutBold includes technician assignment, calendar, visit completion, photographs and
        recurring AMC visits in version 1.1.0. See{' '}
        <Link to={routes.features}>jobs and visits</Link>.
      </p>
    </ArticleLayout>
  )
}
