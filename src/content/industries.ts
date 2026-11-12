export const industries = [
  {
    id: 'electricians',
    label: 'Electricians',
    to: '/for/electricians',
    hint: 'Wiring, DBs, breakdowns',
    blurb: 'Wiring, DBs, breakdowns and fit-out — quote, visit, GST invoice.',
    group: 'Electrical & power',
  },
  {
    id: 'solar',
    label: 'Solar installers',
    to: '/industries#solar',
    hint: 'Roof surveys and installs',
    blurb: 'Roof surveys, install jobs and tax invoices for the shop.',
    group: 'Electrical & power',
  },
  {
    id: 'inverter',
    label: 'Inverter & UPS',
    to: '/industries#inverter',
    hint: 'Battery and backup jobs',
    blurb: 'Battery, inverter and backup installs with UPI on the books.',
    group: 'Electrical & power',
  },
  {
    id: 'plumbers',
    label: 'Plumbers',
    to: '/for/plumbers',
    hint: 'Bathrooms, drainage, sites',
    blurb: 'Bathroom, drainage and site plumbing with a job card and sign-off.',
    group: 'Plumbing & water',
  },
  {
    id: 'ro',
    label: 'RO & water',
    to: '/industries#ro',
    hint: 'Purifier install and AMC',
    blurb: 'Purifier install, service and AMC on the same shop account.',
    group: 'Plumbing & water',
  },
  {
    id: 'ac',
    label: 'AC & HVAC',
    to: '/for/ac-technicians',
    hint: 'Splits, gas, AMC visits',
    blurb: 'Split installs, gas charging, AMC visits and GST invoices.',
    group: 'Cooling & repair',
  },
  {
    id: 'appliance-repair',
    label: 'Appliance repair',
    to: '/industries#appliance-repair',
    hint: 'Fridge, washer, kitchen',
    blurb: 'Fridge, washer, RO and kitchen appliances on customer sites.',
    group: 'Cooling & repair',
  },
  {
    id: 'interior-fit-out',
    label: 'Interior fit-out',
    to: '/industries#interior-fit-out',
    hint: 'Carpentry and finishing',
    blurb: 'On-site carpentry, false ceiling and finishing crews.',
    group: 'Build & finish',
  },
  {
    id: 'painters',
    label: 'Painters',
    to: '/industries#painters',
    hint: 'Site quotes and colour work',
    blurb: 'Site quotes, colour work and a signed visit when the wall is done.',
    group: 'Build & finish',
  },
  {
    id: 'carpenters',
    label: 'Carpenters',
    to: '/industries#carpenters',
    hint: 'Furniture crews on site',
    blurb: 'Modular and on-site furniture crews who bill in GST.',
    group: 'Build & finish',
  },
  {
    id: 'cctv',
    label: 'CCTV & security',
    to: '/industries#cctv',
    hint: 'Cameras, alarm, access',
    blurb: 'Camera, alarm and access jobs with a visit record.',
    group: 'Site & contracts',
  },
  {
    id: 'facility',
    label: 'Facility & AMC',
    to: '/industries#facility',
    hint: 'Recurring site contracts',
    blurb: 'Recurring site visits, technicians and GST for the contract.',
    group: 'Site & contracts',
  },
] as const

export const industryGroups = [
  'Electrical & power',
  'Plumbing & water',
  'Cooling & repair',
  'Build & finish',
  'Site & contracts',
] as const

export function industriesInGroup(group: (typeof industryGroups)[number]) {
  return industries.filter((item) => item.group === group)
}

export const productNav = [
  {
    label: 'Shop loop',
    items: [
      { label: 'Quotes', hint: 'Draft, send, convert', to: '/features' },
      { label: 'Jobs', hint: 'Visits and job cards', to: '/features' },
      { label: 'GST invoices', hint: 'Tax invoice with GSTIN', to: '/features' },
    ],
  },
  {
    label: 'On site',
    items: [
      { label: 'WhatsApp', hint: 'Send the quote from the shop', to: '/guides/whatsapp-quotations-for-service-shops' },
      { label: 'Voice', hint: 'Prepare quotations by voice', to: '/features' },
      { label: 'Sign-off', hint: 'Customer signature on the visit', to: '/features' },
    ],
  },
  {
    label: 'The books',
    items: [
      { label: 'Payments', hint: 'Record UPI and cash', to: '/guides/record-upi-without-collecting-it' },
      { label: 'Team', hint: 'Owner, staff, technician', to: '/features' },
      { label: 'Pricing', hint: '14-day trial · ₹0 · no card', to: '/pricing' },
    ],
  },
] as const
