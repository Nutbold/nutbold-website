export const LEGAL_OPERATOR = 'Nextgen Datalabs (NutBold)'
export const LEGAL_UPDATED = '13 October 2026'

export type LegalSection = { heading: string; body: string }

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    heading: 'Who we are',
    body: `${LEGAL_OPERATOR} operates the NutBold field-service app. This notice is for business owners and team members who create a NutBold account. Last updated ${LEGAL_UPDATED}.`,
  },
  {
    heading: 'What we collect',
    body: 'Account details (name, email, phone, role). Business details (business name, address, GSTIN, UPI). Client, job, visit, quote, invoice, payment, photo, and note records you enter. Device push tokens if you allow notifications. Voice drafts you send to the in-app assistant.',
  },
  {
    heading: 'Why we use it',
    body: 'To run your business in the app: jobs, visits, GST invoices, payment receipts, team invites, and reports. We do not sell your data. We do not use client lists for advertising.',
  },
  {
    heading: 'Processors',
    body: 'We use trusted service providers under contract: a cloud hosting provider for sign-in, the database, file storage and server functions; an AI language-model provider that processes voice or text you send to the assistant, off-device, to draft quotes; and Google and Apple push services to deliver notifications. Payments are handled by our payment gateway. They process data only to provide these services to us. WhatsApp is opened on your device; we do not operate WhatsApp.',
  },
  {
    heading: 'Retention',
    body: 'We keep your business data while the account is open. If you delete your account in the app, we delete the business records we hold for that account. Backups may take a short period to expire.',
  },
  {
    heading: 'Your rights (including DPDP)',
    body: 'You can access and correct business data in the app. You can delete your account from Profile → Delete account. You may also write to the contact email on your Google Play listing.',
  },
  {
    heading: 'Children',
    body: 'NutBold is for businesses. It is not directed at children under 13, and we do not knowingly collect data from them.',
  },
]

export const TERMS_SECTIONS: LegalSection[] = [
  {
    heading: 'The service',
    body: 'NutBold is field-service software for Indian businesses (jobs, visits, quotes, GST invoices, receipts, team). It is provided as-is. You are responsible for GST, invoices, and books you issue to customers.',
  },
  {
    heading: 'Your account',
    body: 'Keep login details safe. Business owners control who is invited. You must have the right to store client and job data you enter.',
  },
  {
    heading: 'Acceptable use',
    body: 'Do not misuse the service, probe other accounts, or upload unlawful content. We may suspend accounts that harm the service or other users.',
  },
  {
    heading: 'Payments in the app',
    body: 'Recording a UPI/cash/bank payment in NutBold is a bookkeeping record. Money still moves in your UPI or bank app. Receipts are computer-generated proof of that record, not a tax invoice.',
  },
  {
    heading: 'Liability',
    body: 'To the extent allowed by law, NutBold is not liable for lost profits, incorrect GST filings, or data you export. Indian law applies.',
  },
  {
    heading: 'Changes',
    body: `We may update these terms. The date above (${LEGAL_UPDATED}) is the current version. Continued use after an in-app update means you accept the new terms.`,
  },
]

export const DELETE_ACCOUNT_STEPS = [
  'Install or open NutBold.',
  'Sign in with the account you want removed.',
  'Go to Profile → Delete account.',
  'Type DELETE and confirm.',
]
