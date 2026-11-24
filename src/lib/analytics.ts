import { PLAY_STORE_URL } from '@/config/site'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export const GA_ID = (import.meta.env.VITE_GA4_MEASUREMENT_ID || '').trim()

export function track(event: string, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === 'undefined' || !GA_ID || typeof window.gtag !== 'function') return
  window.gtag('event', event, params)
}

export function trackTrialCta(location: string) {
  track('generate_lead', { method: 'trial_cta', location })
  track('trial_cta', { location, destination: PLAY_STORE_URL ? 'play_store' : 'pricing' })
  if (PLAY_STORE_URL) track('app_download_click', { store: 'google_play' })
}

export function trackJoinCta(location: string) {
  track('join_team_cta', { location })
}

export function trackAppAuthCta(location: string, action: 'login' | 'signup') {
  track(action === 'signup' ? 'sign_up' : 'login', { method: 'app_web', location })
}

export function trackBuyCta(plan: string, cycle: string) {
  track('begin_checkout', { currency: 'INR', plan, cycle })
}

export function trackContact(method: string) {
  track('contact', { method })
}
