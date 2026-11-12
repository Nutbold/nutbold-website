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
}

const DAY = '2026-11-04'

export const pages: SeoPage[] = [
  {
    path: '/',
    title: 'NutBold — Field Service Management Software for Indian Trades',
    description:
      'Field service software for Indian trades. Voice quotations, WhatsApp follow-up, job cards, GST invoices and UPI payment records. 14-day free trial at app.nutbold.com.',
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
    modified: DAY,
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
    title: 'NutBold Pricing — Launch Offer: 14-Day Free Trial',
    description:
      'Launch offer: 14 days free, no credit card. Quotes, jobs, GST invoices and WhatsApp during the trial. Paid rupee prices will be published here before anyone is billed.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Pricing', path: '/pricing' },
    ],
    primaryKeyword: 'field service software free trial India',
    secondaryKeywords: ['job card app trial', 'GST invoice app Android'],
    intent: 'transactional',
    cluster: 'product',
    index: true,
    modified: DAY,
  },
  {
    path: '/industries',
    title: 'Industries — Field Service Software for Indian Trades | NutBold',
    description:
      'NutBold for electricians, plumbers, AC, appliance repair, interiors, solar, CCTV, painters and more. Quotes, jobs, GST invoices and WhatsApp. 14-day free trial.',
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
    modified: DAY,
  },
  {
    path: '/contact',
    title: 'Contact Nextgen Datalabs (NutBold)',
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
    modified: DAY,
  },
  {
    path: '/privacy',
    title: 'Privacy Policy — NutBold',
    description:
      'How Nextgen Datalabs (NutBold) handles shop data. We do not sell data or use client lists for ads. Groq processes assistant drafts off-device.',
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
    title: 'Guides for Indian Service Shops — Quotes, GST, Job Cards',
    description:
      'Practical guides for electricians, plumbers, AC shops and field-service owners: GST invoices, WhatsApp quotations, job cards and choosing software in India.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
    ],
    primaryKeyword: 'field service software India guide',
    secondaryKeywords: ['GST invoice for electricians', 'job card for service business'],
    intent: 'informational',
    cluster: 'education',
    index: true,
    modified: DAY,
  },
  {
    path: '/guides/field-service-software-india',
    title: 'Field Service Software in India: What a Shop Actually Needs',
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
    title: 'WhatsApp Quotations for Service Shops — Without Losing the Paper Trail',
    description:
      'How Indian service shops send quotations on WhatsApp, why PDFs cannot attach through a chat link, and how to keep follow-up and GST documents in one place.',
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
      'How a job card, calendar visit and customer signature keep an Indian field-service shop honest — and what belongs on the record after the technician leaves.',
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
      'Why most Indian shops should record UPI, cash and bank in the books while money still moves in GPay, PhonePe or the bank — and how overdue invoices work.',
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
      'NutBold helps electrical shops quote wiring and DB work, assign technicians, collect site sign-off and issue GST invoices. Android first. 14-day trial.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'For electricians', path: '/for/electricians' },
    ],
    primaryKeyword: 'GST invoice app for electricians',
    secondaryKeywords: ['job card app for electricians', 'electrical contractor field service'],
    intent: 'commercial',
    cluster: 'trades',
    index: true,
    modified: DAY,
  },
  {
    path: '/for/plumbers',
    title: 'GST Invoice and Job Card App for Plumbers — NutBold',
    description:
      'For plumbing contractors who send people to bathrooms and sites. Quotes, WhatsApp, visits, sign-off and GST invoices on Android. 14-day free trial.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'For plumbers', path: '/for/plumbers' },
    ],
    primaryKeyword: 'GST invoice app for plumbers',
    secondaryKeywords: ['plumbing contractor job card', 'plumber quotation WhatsApp'],
    intent: 'commercial',
    cluster: 'trades',
    index: true,
    modified: DAY,
  },
  {
    path: '/for/ac-technicians',
    title: 'GST Invoice App for AC Technicians — Install, Repair and AMC',
    description:
      'AC shops can draft a split-install quote by voice, schedule AMC visits, collect sign-off and raise a GST invoice. NutBold records UPI; it does not collect it.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'For AC technicians', path: '/for/ac-technicians' },
    ],
    primaryKeyword: 'GST invoice app for AC technicians',
    secondaryKeywords: ['AC AMC management', 'AC installation quotation app'],
    intent: 'commercial',
    cluster: 'trades',
    index: true,
    modified: DAY,
  },
]

export const indexedPages = pages.filter((p) => p.index)

export function pageByPath(path: string) {
  const clean = path === '' ? '/' : path
  return pages.find((p) => p.path === clean)
}
