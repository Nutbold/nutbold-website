// Plans as sold. Keep in step with the app (artifacts/mobile/lib/billing.ts) and
// the billing_plans table (app/SUPABASE_BILLING.sql in the app repo).
export type Cycle = 'monthly' | 'yearly'

/**
 * Is NutBold registered for GST? Until it has a GSTIN it must not charge GST, so prices are flat.
 * Keep in step with GST_REGISTERED in the app (artifacts/mobile/lib/billing.ts).
 */
export const GST_REGISTERED = false

export const PRICING_PLANS = [
  {
    code: 'STANDARD',
    name: 'Standard',
    blurb: 'For one person doing it all.',
    monthly: 299,
    yearly: 2990,
    featured: false,
    features: ['1 user', 'GST quotations and tax invoices', 'WhatsApp send and follow-up', 'Voice assistant in Hindi and English', 'Record UPI, cash and bank payments'],
  },
  {
    code: 'PROFESSIONAL',
    name: 'Professional',
    blurb: 'For an owner with a small team.',
    monthly: 799,
    yearly: 7990,
    featured: true,
    features: ['Up to 5 users', 'Everything in Standard', 'Jobs, site visits and job photos', 'Assign technicians, track visits', 'AMC visits and reminders'],
  },
  {
    code: 'PREMIUM',
    name: 'Premium',
    blurb: 'For a growing service business.',
    monthly: 1999,
    yearly: 19990,
    featured: false,
    features: ['Up to 15 users', 'Everything in Professional', 'Reports and ITR working papers', 'Admin and supervisor roles', 'Priority support'],
  },
] as const

export const pricingFaqs = [
  {
    q: 'How do I pay?',
    a: 'Click Buy on a plan above, or in the app go to Settings, Plan & billing. Log in or create your account, then pay through Razorpay by UPI AutoPay, debit card or credit card. The plan renews automatically each month or year until you cancel.',
  },
  {
    q: 'Is GST added at checkout?',
    a: 'No. You pay the price shown: ₹299, ₹799 or ₹1,999 a month, or the yearly price. Nothing is added at checkout.',
  },
  {
    q: 'What happens when the free trial ends?',
    a: 'If you have not chosen a plan, your account becomes read-only. You can still open and download everything. Nothing is deleted, and choosing a plan unlocks it straight away.',
  },
  {
    q: 'Can I cancel?',
    a: 'Yes, any time from the app. You keep full access until the end of the period you have paid for, then becomes read-only.',
  },
  {
    q: 'Do my technicians pay separately?',
    a: 'No. The owner pays one plan, and it covers every team member up to the plan limit: 1 user on Standard, 5 on Professional, 15 on Premium.',
  },
  {
    q: 'What if a payment fails?',
    a: 'Razorpay retries it. You keep full access for 3 more days while you update your UPI AutoPay or card.',
  },
]
