// Sign-in for the nutbold.com popup. It never keeps a session on nutbold.com: it signs in through
// NutBold's API (api.nutbold.com), then hands the session to app.nutbold.com in the URL fragment,
// which the app reads, stores, and clears from the address bar (app/_layout.tsx).
// Plain requests, no client library: three calls are all the popup needs.
import { API_PUBLIC_KEY, API_URL, APP_URL } from '@/config/site'

type AuthError = { message?: string; code?: string; status?: number }
type Session = { access_token: string; refresh_token: string }

async function authCall(path: string, body: unknown): Promise<{ ok: true; data: Record<string, unknown> } | { ok: false; error: AuthError }> {
  try {
    const res = await fetch(`${API_URL}/auth/v1/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: API_PUBLIC_KEY, Authorization: `Bearer ${API_PUBLIC_KEY}` },
      body: JSON.stringify(body),
    })
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) {
      return {
        ok: false,
        error: {
          status: res.status,
          code: String(data.error_code || (typeof data.code === 'string' ? data.code : '') || ''),
          message: String(data.msg || data.message || data.error_description || data.error || ''),
        },
      }
    }
    return { ok: true, data }
  } catch {
    return { ok: false, error: { message: 'network error' } }
  }
}

const asSession = (d: Record<string, unknown>): Session | null =>
  typeof d.access_token === 'string' && typeof d.refresh_token === 'string' ? { access_token: d.access_token, refresh_token: d.refresh_token } : null

export const APP_LOGIN_URL = `${APP_URL}/login`

/** The app URL that signs the person in. Tokens sit in the fragment, so they never reach a server log. */
export function handoffUrl(accessToken: string, refreshToken: string) {
  const hash = new URLSearchParams({ access_token: accessToken, refresh_token: refreshToken, type: 'handoff' })
  return `${APP_LOGIN_URL}#${hash.toString()}`
}

export function authErrorMessage(error: { message?: string; code?: string; status?: number } | null | undefined) {
  const code = error?.code || ''
  const msg = error?.message || ''
  if (code === 'invalid_credentials' || /invalid login credentials/i.test(msg)) return 'That email and password do not match. Try again or reset your password.'
  if (code === 'email_not_confirmed' || /email not confirmed/i.test(msg)) return 'Confirm your email first. Open the link we sent you, then log in.'
  if (code === 'user_already_exists' || /already (registered|exists)/i.test(msg)) return 'This email already has an account. Log in instead.'
  if (code === 'weak_password') return msg || 'Use a stronger password (at least 6 characters).'
  if (code === 'over_email_send_rate_limit' || error?.status === 429) return 'Too many attempts. Wait a few minutes and try again.'
  if (code === 'email_address_invalid' || /invalid.*email/i.test(msg)) return 'Enter a valid email address.'
  if (/provider is not enabled/i.test(msg)) return 'Google sign-in is not switched on yet. Use email and password.'
  if (/fetch|network/i.test(msg)) return 'Could not reach NutBold. Check your connection and try again.'
  return msg || 'Something went wrong. Try again.'
}

export async function logIn(email: string, password: string): Promise<{ ok: true; url: string } | { ok: false; message: string }> {
  const r = await authCall('token?grant_type=password', { email: email.trim(), password })
  if (!r.ok) return { ok: false, message: authErrorMessage(r.error) }
  const session = asSession(r.data)
  if (!session) return { ok: false, message: authErrorMessage(null) }
  return { ok: true, url: handoffUrl(session.access_token, session.refresh_token) }
}

export type SignupShop = { ownerName: string; bizName: string; industry: string; city: string; phone: string }

/** Same user metadata keys as the app's signupMetaFromForm (lib/profile.ts), so the app builds the shop from them. */
export function signupMetadata(shop: SignupShop) {
  return {
    owner_name: shop.ownerName.trim(),
    phone: shop.phone.trim(),
    biz_name: shop.bizName.trim(),
    city: shop.city.trim(),
    industry: shop.industry,
  }
}

export async function signUp(
  email: string,
  password: string,
  shop: SignupShop,
): Promise<{ ok: true; url: string } | { ok: true; confirmEmail: true } | { ok: false; message: string }> {
  const r = await authCall(`signup?redirect_to=${encodeURIComponent(APP_LOGIN_URL)}`, {
    email: email.trim(),
    password,
    data: signupMetadata(shop),
  })
  if (!r.ok) return { ok: false, message: authErrorMessage(r.error) }
  const session = asSession(r.data)
  if (session) return { ok: true, url: handoffUrl(session.access_token, session.refresh_token) }
  // Email confirmation on: the reply is the user. An existing address comes back with no identities.
  const user = (r.data.user as Record<string, unknown> | undefined) ?? r.data
  const identities = user.identities as unknown[] | undefined
  if (Array.isArray(identities) && identities.length === 0) return { ok: false, message: 'This email already has an account. Log in instead.' }
  return { ok: true, confirmEmail: true }
}

/** Google: the whole tab goes to Google through NutBold's API, then back to app.nutbold.com/login signed in. */
export async function continueWithGoogle(): Promise<{ ok: false; message: string } | { ok: true }> {
  const q = new URLSearchParams({ provider: 'google', redirect_to: APP_LOGIN_URL, prompt: 'select_account' })
  window.location.assign(`${API_URL}/auth/v1/authorize?${q.toString()}`)
  return { ok: true }
}

/** Popup on desktop and tablet; phones go straight to the app's own pages. */
export function popupWanted() {
  return typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches
}
