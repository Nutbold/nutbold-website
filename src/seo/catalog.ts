export type SeoPage = {
  path: string
  title: string
  description: string
  ogTitle?: string
  ogType?: 'website' | 'article'
  robots?: string
  published?: string
  modified?: string
  breadcrumbs: { name: string; path: string }[]
  primaryKeyword: string
  secondaryKeywords: string[]
  intent: 'commercial' | 'informational' | 'navigational' | 'transactional'
  cluster: string
  index: boolean
  /** Visible on the page and mirrored as FAQPage JSON-LD. */
  faqs?: { q: string; a: string }[]
}

const DAY = '2026-11-04'
const SEO_PASS = '2026-11-21'

export const pages: SeoPage[] = [
  {
    path: '/',
    title: 'NutBold — Field Service Management Software for Indian Trades',
    description:
      'Field service software for Indian trades: voice quotations, WhatsApp follow-up, job cards, GST invoices, AMC visits and UPI records. 14-day free trial.',
    ogTitle: 'From first quote to GST invoice — NutBold',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    primaryKeyword: 'field service management software India',
    secondaryKeywords: [
      'field service software for small businesses',
      'technician scheduling app',
      'WhatsApp quotation software',
    ],
    intent: 'commercial',
    cluster: 'fsm-india',
    index: true,
    modified: SEO_PASS,
  },
  {
    path: '/features',
    title: 'NutBold Features — Quotes, Jobs, GST Invoices and WhatsApp',
    description:
      'See how NutBold connects voice quoting, job cards, site visits, GST PDFs, payment records, team roles and ITR working papers on Android.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Features', path: '/features' },
    ],
    primaryKeyword: 'job card app',
    secondaryKeywords: ['GST invoice app', 'technician scheduling app', 'AMC management'],
    intent: 'commercial',
    cluster: 'product',
    index: true,
    modified: DAY,
  },
  {
    path: '/pricing',
    title: 'NutBold Pricing — Plans from ₹299/month, 14-Day Free Trial',
    description:
      'Field service software pricing for Indian trades: Standard ₹299, Professional ₹799, Premium ₹1,999 a month + GST. 14 days free, no card. Pay by UPI AutoPay or card.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Pricing', path: '/pricing' },
    ],
    primaryKeyword: 'field service software price India',
    secondaryKeywords: ['GST invoice app price', 'job card app free trial', 'field service management software cost'],
    intent: 'transactional',
    cluster: 'product',
    index: true,
    modified: SEO_PASS,
  },
  {
    path: '/industries',
    title: 'Industries — Field Service Software for Indian Trades | NutBold',
    description:
      'Field service software for electricians, plumbers, AC, solar, CCTV, pest control, RO and appliance repair businesses in India. Quotes, jobs, GST invoices, AMC.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
    ],
    primaryKeyword: 'field service software for trades India',
    secondaryKeywords: [
      'electrician job card app',
      'AC AMC software',
      'plumber GST invoice app',
    ],
    intent: 'commercial',
    cluster: 'trades',
    index: true,
    modified: SEO_PASS,
  },
  {
    path: '/contact',
    title: 'Contact NutBold — Nextgen Datalabs, India',
    description:
      'Contact the operator of NutBold, the Android field-service app for Indian trades. Privacy, terms and account deletion are also published here.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
    primaryKeyword: 'NutBold contact',
    secondaryKeywords: ['Nextgen Datalabs NutBold'],
    intent: 'navigational',
    cluster: 'trust',
    index: true,
    modified: SEO_PASS,
  },
  {
    path: '/privacy',
    title: 'Privacy Policy — NutBold',
    description:
      'How Nextgen Datalabs (NutBold) handles business data. We do not sell data or use client lists for ads. Groq processes assistant drafts off-device.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy', path: '/privacy' },
    ],
    primaryKeyword: 'NutBold privacy policy',
    secondaryKeywords: [],
    intent: 'navigational',
    cluster: 'trust',
    index: true,
    modified: '2026-10-13',
  },
  {
    path: '/terms',
    title: 'Terms of Service — NutBold',
    description:
      'NutBold is provided as-is. The business remains responsible for GST and books. Indian law applies. Account deletion is available in the app.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms', path: '/terms' },
    ],
    primaryKeyword: 'NutBold terms of service',
    secondaryKeywords: [],
    intent: 'navigational',
    cluster: 'trust',
    index: true,
    modified: '2026-10-13',
  },
  {
    path: '/delete-account',
    title: 'Delete Your NutBold Account — Profile → Delete Account',
    description:
      'Public instructions to delete a NutBold account. Open the Android app, sign in, go to Profile → Delete account, type DELETE. No website login required.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Delete account', path: '/delete-account' },
    ],
    primaryKeyword: 'delete NutBold account',
    secondaryKeywords: [],
    intent: 'navigational',
    cluster: 'trust',
    index: true,
    modified: DAY,
  },
  {
    path: '/guides',
    title: 'Guides for Indian Service Businesses — GST, Quotes, Job Cards, AMC',
    description:
      'Practical guides for electricians, plumbers, AC businesses and field-service owners: GST invoices, WhatsApp quotations, job cards and choosing software in India.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
    ],
    primaryKeyword: 'field service software India guide',
    secondaryKeywords: ['GST invoice for electricians', 'job card for service business'],
    intent: 'informational',
    cluster: 'education',
    index: true,
    modified: SEO_PASS,
  },
  {
    path: '/guides/field-service-software-india',
    title: 'Field Service Software in India: What a Business Actually Needs',
    description:
      'A plain-language guide to field service management software for Indian trades. How it differs from ERP and CRM, and what to check before you buy.',
    ogType: 'article',
    published: DAY,
    modified: DAY,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: 'Field service software in India', path: '/guides/field-service-software-india' },
    ],
    primaryKeyword: 'field service management software India',
    secondaryKeywords: ['field service software for small businesses', 'AMC management'],
    intent: 'informational',
    cluster: 'fsm-india',
    index: true,
  },
  {
    path: '/guides/gst-invoice-for-electricians',
    title: 'GST Invoice for Electricians: GSTIN, HSN, CGST and SGST',
    description:
      'What a professional GST tax invoice for electrical work should include, how CGST/SGST and IGST differ, and what software can and cannot do for you.',
    ogType: 'article',
    published: DAY,
    modified: DAY,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: 'GST invoice for electricians', path: '/guides/gst-invoice-for-electricians' },
    ],
    primaryKeyword: 'GST invoice app for electricians',
    secondaryKeywords: ['GST invoice for electricians', 'HSN SAC electrical services'],
    intent: 'informational',
    cluster: 'gst',
    index: true,
  },
  {
    path: '/guides/whatsapp-quotations-for-service-shops',
    title: 'WhatsApp Quotations for Service Businesses: Keep the Paper Trail',
    description:
      'How Indian service businesses send quotations on WhatsApp, why PDFs cannot attach through a chat link, and how to keep follow-up and GST documents in one place.',
    ogType: 'article',
    published: DAY,
    modified: DAY,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: 'WhatsApp quotations', path: '/guides/whatsapp-quotations-for-service-shops' },
    ],
    primaryKeyword: 'WhatsApp quotation software',
    secondaryKeywords: ['send quotation on WhatsApp', 'quote follow up service business'],
    intent: 'informational',
    cluster: 'whatsapp',
    index: true,
  },
  {
    path: '/guides/job-cards-and-site-visits',
    title: 'Job Cards and Site Visits: From Assignment to Customer Sign-Off',
    description:
      'How a job card, calendar visit and customer signature keep an Indian field-service business honest — and what belongs on the record after the technician leaves.',
    ogType: 'article',
    published: DAY,
    modified: DAY,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: 'Job cards and site visits', path: '/guides/job-cards-and-site-visits' },
    ],
    primaryKeyword: 'job card app',
    secondaryKeywords: ['technician scheduling app', 'customer sign-off field service'],
    intent: 'informational',
    cluster: 'jobs',
    index: true,
  },
  {
    path: '/guides/record-upi-without-collecting-it',
    title: 'Record UPI and Cash Without Becoming a Payment Gateway',
    description:
      'Why most Indian businesses should record UPI, cash and bank in the books while money still moves in GPay, PhonePe or the bank — and how overdue invoices work.',
    ogType: 'article',
    published: DAY,
    modified: DAY,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: 'Record UPI payments', path: '/guides/record-upi-without-collecting-it' },
    ],
    primaryKeyword: 'record UPI payment service business',
    secondaryKeywords: ['UPI receipt vs tax invoice', 'overdue invoice tracking'],
    intent: 'informational',
    cluster: 'payments',
    index: true,
  },
  {
    path: '/for/electricians',
    title: 'GST Invoice and Job Card App for Electricians — NutBold',
    description:
      'NutBold helps electrical businesses quote wiring and DB work, assign technicians, collect site sign-off and issue GST invoices. Android first. 14-day trial.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
      { name: 'Electricians', path: '/for/electricians' },
    ],
    primaryKeyword: 'GST invoice app for electricians',
    secondaryKeywords: ['job card app for electricians', 'electrical contractor field service'],
    intent: 'commercial',
    cluster: 'trades',
    index: true,
    modified: SEO_PASS,
    faqs: [
      {
        q: 'Is NutBold a GST billing app for electricians?',
        a: 'It makes GST quotations and tax invoices with GSTIN, HSN/SAC and CGST/SGST or IGST, and it also runs the job: technician assignment, site visit, photos and customer sign-off.',
      },
      {
        q: 'Can my wireman see the invoice amounts?',
        a: 'No. Technicians only see assigned jobs and visits. Owners and admins handle invoices.',
      },
    ],
  },
  {
    path: '/for/plumbers',
    title: 'GST Invoice and Job Card App for Plumbers — NutBold',
    description:
      'For plumbing contractors who send people to bathrooms and sites. Quotes, WhatsApp, visits, sign-off and GST invoices on Android. 14-day free trial.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
      { name: 'Plumbers', path: '/for/plumbers' },
    ],
    primaryKeyword: 'GST invoice app for plumbers',
    secondaryKeywords: ['plumbing contractor job card', 'plumber quotation WhatsApp'],
    intent: 'commercial',
    cluster: 'trades',
    index: true,
    modified: SEO_PASS,
    faqs: [
      {
        q: 'Can I quote a bathroom plumbing job from the site?',
        a: 'Yes. Speak or type the work, catalog rates fill the lines, and NutBold opens WhatsApp with the quotation message so you can share the PDF from the phone.',
      },
      {
        q: 'Do plumbers need a GST invoice?',
        a: 'Registered plumbing contractors issue tax invoices, and builders often ask for one. NutBold formats the invoice; GST registration and rates are for you and your CA to confirm.',
      },
    ],
  },
  {
    path: '/for/ac-technicians',
    title: 'GST Invoice App for AC Technicians — Install, Repair and AMC',
    description:
      'AC businesses can draft a split-install quote by voice, schedule AMC visits, collect sign-off and raise a GST invoice. NutBold records UPI; it does not collect it.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
      { name: 'AC technicians', path: '/for/ac-technicians' },
    ],
    primaryKeyword: 'GST invoice app for AC technicians',
    secondaryKeywords: ['AC AMC management', 'AC installation quotation app'],
    intent: 'commercial',
    cluster: 'trades',
    index: true,
    modified: SEO_PASS,
    faqs: [
      {
        q: 'Can NutBold remind me about AC AMC services?',
        a: 'AMC services are recurring visits on the technician calendar, so each service is scheduled, assigned and signed off instead of remembered.',
      },
      {
        q: 'Can I quote split AC installation with copper piping?',
        a: 'Yes. Installation, piping per metre, stand and AMC are separate lines from your catalog, with GST split on the quotation.',
      },
    ],
  },
  {
    path: '/for/solar-installers',
    title: 'Solar Installer Software India — Survey, Quote, GST Invoice',
    description:
      'For rooftop solar installers and EPC businesses: site survey, GST quotation, install job card, customer sign-off, cleaning AMC visits and UPI records.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
      { name: 'Solar installers', path: '/for/solar-installers' },
    ],
    primaryKeyword: 'solar installer software India',
    secondaryKeywords: ['solar quotation format', 'solar EPC job management app', 'solar AMC software'],
    intent: 'commercial',
    cluster: 'trades',
    index: true,
    published: SEO_PASS,
    modified: SEO_PASS,
    faqs: [
      {
        q: 'Can NutBold make a GST quotation for a rooftop solar install?',
        a: 'Yes. Add panels, inverter, structure, cabling and labour as lines from your catalog, set HSN/SAC and the tax split, and share the quotation PDF on WhatsApp. Confirm GST rates for your supply with your CA.',
      },
      {
        q: 'Does it handle panel cleaning and service AMC?',
        a: 'Yes. Set up recurring visits for the AMC so each cleaning or check appears on the technician calendar, with photos and customer sign-off on every visit.',
      },
      {
        q: 'Does NutBold apply for subsidy or net-metering on my behalf?',
        a: 'No. NutBold runs quotes, jobs, visits and GST invoices for the business. Subsidy portals, DISCOM approvals and net-metering paperwork stay with your team.',
      },
    ],
  },
  {
    path: '/for/cctv-installers',
    title: 'CCTV Installation Software — Quotes, Job Cards, AMC | NutBold',
    description:
      'For CCTV, alarm and access-control installers in India: camera quotations on WhatsApp, install job cards, site photos, sign-off, AMC visits and GST invoices.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
      { name: 'CCTV installers', path: '/for/cctv-installers' },
    ],
    primaryKeyword: 'CCTV installation software',
    secondaryKeywords: ['CCTV quotation format', 'CCTV AMC management', 'security system installer app'],
    intent: 'commercial',
    cluster: 'trades',
    index: true,
    published: SEO_PASS,
    modified: SEO_PASS,
    faqs: [
      {
        q: 'Can I send a CCTV quotation with cameras, DVR and cabling?',
        a: 'Yes. Each camera, NVR or DVR, hard disk, cable run and labour item is a line with your catalog rate and HSN/SAC. NutBold opens WhatsApp with the quote message and you share the PDF from the phone.',
      },
      {
        q: 'How do CCTV AMC visits work?',
        a: 'Create the AMC as recurring visits. Each visit is assigned to a technician, and photos plus the customer signature are saved on the job.',
      },
      {
        q: 'Does NutBold monitor cameras?',
        a: 'No. NutBold is software for quotes, jobs, visits and GST invoices. It does not connect to cameras or recorders.',
      },
    ],
  },
  {
    path: '/for/pest-control',
    title: 'Pest Control Software India — Job Sheets, AMC, GST Invoices',
    description:
      'For pest control services in India: treatment quotations, job sheets, recurring AMC treatments, technician scheduling, customer sign-off and GST invoices.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
      { name: 'Pest control', path: '/for/pest-control' },
    ],
    primaryKeyword: 'pest control software India',
    secondaryKeywords: ['pest control job sheet', 'pest control AMC software', 'pest control invoice format'],
    intent: 'commercial',
    cluster: 'trades',
    index: true,
    published: SEO_PASS,
    modified: SEO_PASS,
    faqs: [
      {
        q: 'Can NutBold schedule quarterly or monthly pest control treatments?',
        a: 'Yes. A pest control AMC becomes a series of recurring visits on the technician calendar, so the next treatment is not forgotten.',
      },
      {
        q: 'Is there a job sheet the customer signs?',
        a: 'Each visit records the technician, the work done, photos and the customer signature with a timestamp. That record stays on the job next to the invoice.',
      },
      {
        q: 'Does NutBold track chemical stock?',
        a: 'No. NutBold does not run inventory. It covers quotations, jobs, visits, GST invoices and payment records.',
      },
    ],
  },
  {
    path: '/for/ro-water-purifier',
    title: 'RO Service Software — Water Purifier Install, Repair and AMC',
    description:
      'For RO and water purifier dealers and service businesses: install quotations, service calls, filter-change AMC visits, technician scheduling and GST invoices.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
      { name: 'RO and water purifier', path: '/for/ro-water-purifier' },
    ],
    primaryKeyword: 'RO service software',
    secondaryKeywords: ['water purifier AMC software', 'RO service app', 'RO service bill format'],
    intent: 'commercial',
    cluster: 'trades',
    index: true,
    published: SEO_PASS,
    modified: SEO_PASS,
    faqs: [
      {
        q: 'Can I run filter-change AMC for RO customers?',
        a: 'Yes. Each AMC is a set of recurring visits. The technician sees the next service on the calendar and the customer signs when it is done.',
      },
      {
        q: 'Can a technician record a UPI payment at the door?',
        a: 'Yes. Record UPI, cash or bank against the invoice. The money still moves in GPay, PhonePe or your bank; NutBold does not collect it.',
      },
    ],
  },
  {
    path: '/for/appliance-repair',
    title: 'Appliance Repair Software — Service Calls, Job Cards, GST Bills',
    description:
      'For fridge, washing machine and kitchen appliance repair businesses: service-call job cards, technician scheduling, sign-off, GST invoices and UPI records.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
      { name: 'Appliance repair', path: '/for/appliance-repair' },
    ],
    primaryKeyword: 'appliance repair software',
    secondaryKeywords: ['home appliance service app', 'service call management India', 'repair job card format'],
    intent: 'commercial',
    cluster: 'trades',
    index: true,
    published: SEO_PASS,
    modified: SEO_PASS,
    faqs: [
      {
        q: 'Can I assign service calls to different technicians?',
        a: 'Yes. Each call becomes a job with a customer, site and assigned technician. Technicians only see the jobs assigned to them.',
      },
      {
        q: 'Can I bill parts and labour on one GST invoice?',
        a: 'Yes. Parts and labour are separate lines with their own HSN or SAC, and the invoice shows CGST/SGST or IGST and the amount in words.',
      },
    ],
  },
  {
    path: '/guides/amc-contracts-for-service-businesses',
    title: 'AMC Contracts for Service Businesses: Visits, Renewals, GST',
    description:
      'How Indian service businesses run annual maintenance contracts: what an AMC should list, scheduling recurring visits, proof of service, renewals and GST invoicing.',
    ogType: 'article',
    published: SEO_PASS,
    modified: SEO_PASS,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: 'AMC contracts', path: '/guides/amc-contracts-for-service-businesses' },
    ],
    primaryKeyword: 'AMC management software',
    secondaryKeywords: ['annual maintenance contract format', 'AMC software India', 'AMC renewal reminder'],
    intent: 'informational',
    cluster: 'amc',
    index: true,
  },
  {
    path: '/guides/gst-quotation-format',
    title: 'GST Quotation Format for Service Businesses (What to Include)',
    description:
      'GST quotation format for Indian service and installation work: GSTIN, line items with HSN/SAC, tax split, validity, terms, and sending it on WhatsApp.',
    ogType: 'article',
    published: SEO_PASS,
    modified: SEO_PASS,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: 'GST quotation format', path: '/guides/gst-quotation-format' },
    ],
    primaryKeyword: 'GST quotation format',
    secondaryKeywords: ['quotation format for service', 'quotation app India', 'estimate vs tax invoice'],
    intent: 'informational',
    cluster: 'gst',
    index: true,
  },
  {
    path: '/guides/billing-app-vs-field-service-app',
    title: 'Billing App vs Field Service App: Vyapar, myBillBook, Zoho FSM',
    description:
      'GST billing apps and field service software solve different problems. How Vyapar, myBillBook, Zoho FSM, Jobber and NutBold fit an Indian service business.',
    ogType: 'article',
    published: SEO_PASS,
    modified: SEO_PASS,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: 'Billing app vs field service app', path: '/guides/billing-app-vs-field-service-app' },
    ],
    primaryKeyword: 'field service software vs billing app',
    secondaryKeywords: ['Vyapar alternative for service business', 'myBillBook alternative', 'Jobber alternative India', 'Zoho FSM alternative'],
    intent: 'commercial',
    cluster: 'fsm-india',
    index: true,
  },
]

export const indexedPages = pages.filter((p) => p.index)

export function pageByPath(path: string) {
  const clean = path === '' ? '/' : path
  return pages.find((p) => p.path === clean)
}
