const trimSlash = (value: string) => value.replace(/\/+$/, '')

const env = (key: keyof ImportMetaEnv) => (import.meta.env[key] || '').trim()

export const SITE_URL = trimSlash(env('VITE_SITE_URL') || 'https://nutbold.com')
export const APP_URL = trimSlash(env('VITE_APP_URL') || 'https://app.nutbold.com')
/** Public Supabase project values (the same ones shipped in the app). Used only by the sign-in popup. */
export const SUPABASE_URL = env('VITE_SUPABASE_URL') || 'https://ftfvyzydhjvjjkbvfxwh.supabase.co'
export const SUPABASE_PUBLISHABLE_KEY = env('VITE_SUPABASE_PUBLISHABLE_KEY') || 'sb_publishable_X8IhRSrZm3fscFA0u85v5w_ZlxWhLHV'
export const PLAY_STORE_URL = env('VITE_PLAY_STORE_URL')
/** Direct APK download. The Worker serves the latest EAS release at /download/NutBold.apk. */
export const APK_URL = env('VITE_APK_URL') || '/download/NutBold.apk'
export const APK_VERSION = env('VITE_APK_VERSION')
/** Public contact address. Override with VITE_CONTACT_EMAIL. */
export const CONTACT_EMAIL = env('VITE_CONTACT_EMAIL') || 'nutboldhq@gmail.com'
export const FORMSPREE_ID = env('VITE_FORMSPREE_ID')

export const ANDROID_PACKAGE = 'com.nutbold.app'
export const DEEP_LINK_SCHEME = 'nutbold'

export const site = {
  name: 'NutBold',
  operator: 'Nextgen Datalabs (NutBold)',
  version: '1.1.0',
  legalUpdated: '13 October 2026',
  tagline: 'From first quote to GST invoice.',
  oneLiner:
    'Field service software for Indian trades — quotes, visits, GST invoices, WhatsApp, and a voice assistant.',
  url: SITE_URL,
  appUrl: APP_URL,
  playStoreUrl: PLAY_STORE_URL,
  contactEmail: CONTACT_EMAIL,
  formspreeId: FORMSPREE_ID,
  androidPackage: ANDROID_PACKAGE,
  deepLinkScheme: DEEP_LINK_SCHEME,
  joinDeepLink: `${DEEP_LINK_SCHEME}://invite`,
} as const

export const routes = {
  home: '/',
  features: '/features',
  pricing: '/pricing',
  privacy: '/privacy',
  terms: '/terms',
  deleteAccount: '/delete-account',
  contact: '/contact',
  trial: '/pricing#trial',
  join: '/pricing#join',
  guides: '/guides',
  industries: '/industries',
  forElectricians: '/for/electricians',
  forPlumbers: '/for/plumbers',
  forAc: '/for/ac-technicians',
} as const

/** Primary conversion. Play listing when configured; otherwise in-app trial instructions. */
export function trialHref() {
  return PLAY_STORE_URL || routes.trial
}

export function trialIsExternal() {
  return Boolean(PLAY_STORE_URL)
}

export function joinHref() {
  return routes.join
}

export function appLoginHref() {
  return `${APP_URL}/login`
}

export function appSignupHref() {
  return `${APP_URL}/register`
}

/** Buy a plan: the app remembers it through log in or sign up, then opens Razorpay checkout. */
export function buyHref(plan: 'STANDARD' | 'PROFESSIONAL' | 'PREMIUM', cycle: 'monthly' | 'yearly') {
  return `${APP_URL}/login?buy=${plan}&cycle=${cycle}`
}

export function absoluteUrl(pathname: string) {
  if (pathname.startsWith('http')) return pathname
  return `${SITE_URL}${pathname.startsWith('/') ? pathname : `/${pathname}`}`
}

export function playStoreConfigured() {
  return Boolean(PLAY_STORE_URL)
}

export function contactConfigured() {
  return Boolean(CONTACT_EMAIL)
}
