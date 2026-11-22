// Sign-in for the nutbold.com popup. It never keeps a session on nutbold.com:
// it signs in with Supabase, then hands the session to app.nutbold.com in the URL fragment,
// which the app reads, stores, and clears from the address bar (app/_layout.tsx).
import type { SupabaseClient } from '@supabase/supabase-js'
import { APP_URL, SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '@/config/site'

let client: Promise<SupabaseClient> | null = null

function supabase() {
  client ??= import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
        // Implicit flow: Google returns tokens to app.nutbold.com directly (PKCE would leave
        // the code verifier behind on nutbold.com).
        flowType: 'implicit',
      },
    }),
  )
  return client
}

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
  const sb = await supabase()
  const { data, error } = await sb.auth.signInWithPassword({ email: email.trim(), password })
  if (error || !data.session) return { ok: false, message: authErrorMessage(error) }
  return { ok: true, url: handoffUrl(data.session.access_token, data.session.refresh_token) }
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
  const sb = await supabase()
  const { data, error } = await sb.auth.signUp({
    email: email.trim(),
    password,
    options: { data: signupMetadata(shop), emailRedirectTo: APP_LOGIN_URL },
  })
  if (error) return { ok: false, message: authErrorMessage(error) }
  if (data.session) return { ok: true, url: handoffUrl(data.session.access_token, data.session.refresh_token) }
  if (data.user && (data.user.identities?.length ?? 1) === 0) return { ok: false, message: 'This email already has an account. Log in instead.' }
  return { ok: true, confirmEmail: true }
}

/** Google: Supabase takes the whole tab to Google, then back to app.nutbold.com/login signed in. */
export async function continueWithGoogle(): Promise<{ ok: false; message: string } | { ok: true }> {
  const sb = await supabase()
  const { error } = await sb.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: APP_LOGIN_URL, queryParams: { prompt: 'select_account' } },
  })
  if (error) return { ok: false, message: authErrorMessage(error) }
  return { ok: true }
}

/** Popup on desktop and tablet; phones go straight to the app's own pages. */
export function popupWanted() {
  return typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches
}
