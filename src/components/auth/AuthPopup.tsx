import { ArrowLeft, Eye, EyeOff, Lock, Mail, Mic, Send, User, X, Briefcase } from 'lucide-react'
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { APP_URL } from '@/config/site'
import { trackAppAuthCta } from '@/lib/analytics'
import { continueWithGoogle, logIn, signUp } from '@/lib/appAuth'
import type { AuthMode } from './AuthPopupProvider'

const TRADES = ['Electrical', 'Plumbing', 'HVAC', 'Solar', 'CCTV', 'Pest Control', 'Appliance Repair', 'Painting', 'Carpentry', 'Interior Design', 'Cleaning', 'Other']

function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  )
}

function Field({
  label,
  icon,
  error,
  children,
  htmlFor,
}: {
  label: string
  icon?: ReactNode
  error?: string
  children: ReactNode
  htmlFor: string
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] font-semibold text-muted">
        {label}
      </label>
      <div
        className={`flex h-12 items-center gap-2.5 rounded-xl border bg-white px-3.5 transition focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15 ${
          error ? 'border-rose' : 'border-line'
        }`}
      >
        {icon ? <span className="text-muted/70">{icon}</span> : null}
        {children}
      </div>
      {error ? (
        <p className="mt-1 text-[12.5px] text-rose" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

const inputCls = 'auth-input h-full min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted/60'

/** Story side: the same account-book quotation as the app's sign-in screen. */
function StoryPanel() {
  const lines = [
    ['Fan point wiring', 'SAC 9954, 4 × 450', '1,800'],
    ['MCB 32A replacement', 'SAC 9987, 1 × 1,150', '1,150'],
    ['Site visit', 'SAC 9987, 1 × 350', '350'],
  ]
  return (
    <div className="hidden min-h-0 min-w-0 flex-[1.05] flex-col justify-center gap-6 overflow-hidden rounded-[22px] border border-[#F6DED0] bg-[#FFF3EB] p-9 lg:flex [@media(max-height:760px)]:gap-4 [@media(max-height:760px)]:p-7" aria-hidden>
      <div>
        <p className="text-[30px] font-bold leading-[1.15] tracking-tight text-ink [@media(max-height:760px)]:text-[26px]">Quotes, jobs and GST invoices, right from the site.</p>
        <p className="mt-3 text-[15px] leading-6 text-muted">Field service software for Indian trades. Run your business from your phone or the web.</p>
      </div>
      <div className="relative w-full max-w-[380px] -rotate-[1.5deg] rounded-[10px] border border-[#EFE4DB] bg-[#FFFEFB] px-5 py-4 text-[#27346B] shadow-[0_20px_36px_-20px_rgba(39,52,107,0.35)]">
        <div className="flex justify-between gap-3 border-b border-dashed border-[#E6E8EF] pb-2.5">
          <div>
            <p className="text-[15px] font-bold">Sharma Electricals</p>
            <p className="text-[11px] text-[#5B6694]">Kothrud, Pune</p>
          </div>
          <div className="text-right">
            <p className="text-[13px] font-semibold">GST quotation</p>
            <p className="text-[11px] tabular-nums text-[#5B6694]">NB-Q-042</p>
          </div>
        </div>
        <div className="mt-2.5 space-y-2">
          {lines.map(([name, sub, amt]) => (
            <div key={name} className="flex justify-between gap-3">
              <div>
                <p className="text-[13px] font-medium">{name}</p>
                <p className="text-[11px] tabular-nums text-[#5B6694]">{sub}</p>
              </div>
              <p className="text-[13px] font-medium tabular-nums">₹{amt}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 space-y-1 border-t border-[#E6E8EF] pt-2.5">
          <div className="flex justify-between text-[12px]">
            <span className="text-[#5B6694]">CGST 9% + SGST 9%</span>
            <span className="tabular-nums">₹594</span>
          </div>
          <div className="flex justify-between text-[14.5px] font-bold">
            <span>Total</span>
            <span className="tabular-nums">₹3,894</span>
          </div>
        </div>
        <p className="mt-3 flex items-center gap-2 text-[11.5px] font-medium text-[#5B6694]">
          <span className="h-[7px] w-[7px] rounded-full bg-[#25A366]" /> Sent on WhatsApp, seen at 10:42
        </p>
        <span className="absolute bottom-3 right-4 -rotate-[9deg] rounded-lg border-2 border-brand bg-white/90 px-2.5 py-0.5 text-[11.5px] font-bold text-brand">
          Paid by UPI
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 [@media(max-height:820px)]:hidden">
        {[
          [Mic, 'Speak the quote', 'Say the job in Hindi or English. NutBold drafts the GST quotation.'],
          [Send, 'Send it, get paid', 'Share on WhatsApp, invoice with your GSTIN, record UPI or cash.'],
        ].map(([Icon, title, body]) => {
          const I = Icon as typeof Mic
          return (
            <div key={title as string} className="rounded-2xl border border-[#F6DED0] bg-white p-4">
              <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#FFE7DA] text-brand">
                <I size={18} />
              </span>
              <p className="text-[15px] font-semibold text-ink">{title as string}</p>
              <p className="mt-1 text-[13px] leading-[19px] text-muted">{body as string}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function AuthPopup({
  mode,
  onMode,
  onClose,
}: {
  mode: AuthMode
  onMode: (m: AuthMode) => void
  onClose: () => void
}) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState<1 | 2>(1)
  const [busy, setBusy] = useState<null | 'email' | 'google'>(null)
  const [formError, setFormError] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showPw, setShowPw] = useState(false)
  const [sentTo, setSentTo] = useState('')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [biz, setBiz] = useState('')
  const [trade, setTrade] = useState('')
  const [otherTrade, setOtherTrade] = useState('')
  const [city, setCity] = useState('')
  const [phone, setPhone] = useState('')

  const signup = mode === 'signup'
  const shopStep = signup && step === 2

  // Esc closes, the page behind does not scroll, focus starts in the dialog and returns afterwards.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>('button, a[href], input, select, [tabindex]:not([tabindex="-1"])')
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      before?.focus?.()
    }
  }, [onClose])

  useEffect(() => {
    setStep(1)
    setErrors({})
    setFormError('')
    setSentTo('')
    requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLInputElement>('input')?.focus())
  }, [mode])

  const validateAccount = () => {
    const e: Record<string, string> = {}
    if (signup && !name.trim()) e.name = 'Enter your name'
    if (!email.trim()) e.email = 'Enter your email'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = 'Enter a valid email address'
    if (!password) e.password = signup ? 'Use at least 6 characters' : 'Enter your password'
    else if (signup && password.length < 6) e.password = 'Use at least 6 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validateShop = () => {
    const e: Record<string, string> = {}
    if (!biz.trim()) e.biz = 'Enter your business name'
    if (!trade) e.trade = 'Pick your trade'
    if (trade === 'Other' && !otherTrade.trim()) e.otherTrade = 'Tell us your trade'
    if (!city.trim()) e.city = 'Enter your city'
    if (!/^[6-9]\d{9}$/.test(phone.trim())) e.phone = 'Enter a 10-digit Indian mobile number'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const go = (url: string) => {
    window.location.assign(url)
  }

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    setFormError('')
    if (!signup) {
      if (!validateAccount()) return
      setBusy('email')
      const res = await logIn(email, password)
      if (res.ok) return go(res.url)
      setBusy(null)
      setFormError(res.message)
      return
    }
    if (step === 1) {
      if (validateAccount()) setStep(2)
      return
    }
    if (!validateShop()) return
    setBusy('email')
    const res = await signUp(email, password, {
      ownerName: name,
      bizName: biz,
      industry: trade === 'Other' ? otherTrade.trim() : trade,
      city,
      phone,
    })
    if (res.ok && 'url' in res) return go(res.url)
    setBusy(null)
    if (res.ok) setSentTo(email.trim())
    else setFormError(res.message)
  }

  const onGoogle = async () => {
    setFormError('')
    setBusy('google')
    trackAppAuthCta('auth-popup', signup ? 'signup' : 'login')
    const res = await continueWithGoogle()
    if (!res.ok) {
      setBusy(null)
      setFormError(res.message)
    }
  }

  const title = sentTo ? 'Check your email' : !signup ? 'Welcome back' : shopStep ? 'Tell us about your business' : 'Create your account'
  const sub = sentTo
    ? `We sent a confirmation link to ${sentTo}. Open it on this device and you will land in your new account.`
    : !signup
      ? 'Log in to pick up your quotes, jobs and invoices.'
      : shopStep
        ? 'This goes on your quotes and GST invoices. You can change it later in Settings.'
        : '14 days free, no card needed. Same account on your phone and the web.'

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/45 p-4 backdrop-blur-[2px] motion-safe:animate-[authFade_180ms_ease-out]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[calc(100dvh-32px)] w-full max-w-[440px] gap-3 overflow-hidden rounded-[28px] bg-white p-3 shadow-[0_40px_80px_-30px_rgba(26,17,14,0.45)] motion-safe:animate-[authPop_220ms_ease-out] lg:max-w-[980px]"
      >
        <StoryPanel />

        <div className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5 pt-10 sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line bg-white text-ink transition hover:bg-cream"
          >
            <X size={20} />
          </button>

          <div className="mx-auto w-full max-w-[380px]">
            {shopStep && !sentTo ? (
              <button type="button" onClick={() => setStep(1)} className="mb-3 flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-brand-dark">
                <ArrowLeft size={16} /> Your account
              </button>
            ) : null}

            <div className="flex flex-col items-center text-center">
              <img src="/brand/icon.png" alt="" width={44} height={44} className="h-11 w-11 rounded-xl" />
              {signup && !sentTo ? (
                <span className="mt-4 rounded-full bg-paper px-2.5 py-1 text-[12.5px] font-semibold text-brand-dark">Step {step} of 2</span>
              ) : null}
              <h2 id={titleId} className="mt-3 text-[26px] font-bold tracking-tight text-ink">
                {title}
              </h2>
              <p className="mt-1.5 text-[15px] leading-[22px] text-muted">{sub}</p>
            </div>

            {sentTo ? (
              <div className="mt-6 space-y-3 text-center">
                <a href={`${APP_URL}/login`} className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-brand text-[15px] font-semibold text-white hover:bg-brand-dark">
                  Go to log in
                </a>
                <p className="text-[13px] text-muted">No email? Check spam, or wait a minute before trying again.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="mt-6">
                {!shopStep ? (
                  <>
                    <button
                      type="button"
                      onClick={onGoogle}
                      disabled={!!busy}
                      className="flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-line bg-white text-[15px] font-semibold text-ink transition hover:bg-cream disabled:opacity-60"
                    >
                      <GoogleG /> {busy === 'google' ? 'Opening Google…' : signup ? 'Sign up with Google' : 'Continue with Google'}
                    </button>
                    {signup ? (
                      <p className="mt-2 text-center text-[12.5px] leading-[18px] text-muted/80">Your business is named after your Google account. Rename it any time in Settings.</p>
                    ) : null}
                    <div className="my-5 flex items-center gap-3 text-[13px] font-medium text-muted/70" aria-hidden>
                      <span className="h-px flex-1 bg-line" /> or use your email <span className="h-px flex-1 bg-line" />
                    </div>
                    <div className="space-y-4">
                      {signup ? (
                        <Field label="Your name" htmlFor="ap-name" icon={<User size={17} />} error={errors.name}>
                          <input id="ap-name" className={inputCls} autoComplete="name" placeholder="Rahul Sharma" value={name} onChange={(e) => setName(e.target.value)} />
                        </Field>
                      ) : null}
                      <Field label="Email" htmlFor="ap-email" icon={<Mail size={17} />} error={errors.email}>
                        <input id="ap-email" type="email" className={inputCls} autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                      </Field>
                      <Field label="Password" htmlFor="ap-password" icon={<Lock size={17} />} error={errors.password}>
                        <input
                          id="ap-password"
                          type={showPw ? 'text' : 'password'}
                          className={inputCls}
                          autoComplete={signup ? 'new-password' : 'current-password'}
                          placeholder={signup ? 'At least 6 characters' : 'Your password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                        <button type="button" onClick={() => setShowPw((v) => !v)} aria-label={showPw ? 'Hide password' : 'Show password'} className="cursor-pointer text-muted/70 hover:text-ink">
                          {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
                        </button>
                      </Field>
                    </div>
                    {!signup ? (
                      <div className="mt-2.5 text-right">
                        <a href={`${APP_URL}/forgot`} className="text-[13.5px] font-semibold text-brand-dark hover:underline">
                          Forgot password?
                        </a>
                      </div>
                    ) : null}
                  </>
                ) : (
                  <div className="space-y-4">
                    <Field label="Business name" htmlFor="ap-biz" icon={<Briefcase size={17} />} error={errors.biz}>
                      <input id="ap-biz" className={inputCls} autoComplete="organization" placeholder="Sharma Electricals" value={biz} onChange={(e) => setBiz(e.target.value)} />
                    </Field>
                    <div>
                      <p className="mb-1.5 text-[13px] font-semibold text-muted">Your trade</p>
                      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Your trade">
                        {TRADES.map((t) => (
                          <button
                            key={t}
                            type="button"
                            role="radio"
                            aria-checked={trade === t}
                            onClick={() => setTrade(t)}
                            className={`cursor-pointer rounded-full border px-3 py-1.5 text-[13px] font-medium transition ${
                              trade === t ? 'border-brand bg-paper text-brand-dark' : 'border-line bg-white text-muted hover:border-[#e8c3b1]'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                      {errors.trade ? <p className="mt-1 text-[12.5px] text-rose" role="alert">{errors.trade}</p> : null}
                    </div>
                    {trade === 'Other' ? (
                      <Field label="Your trade" htmlFor="ap-other" error={errors.otherTrade}>
                        <input id="ap-other" className={inputCls} placeholder="Fabrication, false ceiling…" value={otherTrade} onChange={(e) => setOtherTrade(e.target.value)} />
                      </Field>
                    ) : null}
                    <Field label="City" htmlFor="ap-city" error={errors.city}>
                      <input id="ap-city" className={inputCls} autoComplete="address-level2" placeholder="Pune" value={city} onChange={(e) => setCity(e.target.value)} />
                    </Field>
                    <Field label="Mobile number" htmlFor="ap-phone" icon={<span className="text-[15px] font-medium text-ink">+91</span>} error={errors.phone}>
                      <input
                        id="ap-phone"
                        inputMode="numeric"
                        className={inputCls}
                        autoComplete="tel-national"
                        placeholder="98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
                      />
                    </Field>
                  </div>
                )}

                {formError ? (
                  <p className="mt-4 rounded-lg bg-[#FDEDF1] px-3 py-2 text-center text-[13.5px] text-rose" role="alert">
                    {formError}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={!!busy}
                  className="mt-5 flex h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-brand text-[15.5px] font-semibold text-white shadow-[0_12px_28px_-14px_rgba(254,94,32,0.9)] transition hover:bg-brand-dark disabled:opacity-60"
                >
                  {busy === 'email'
                    ? signup
                      ? 'Creating your account…'
                      : 'Logging in…'
                    : !signup
                      ? 'Log in'
                      : shopStep
                        ? 'Create my account'
                        : 'Continue'}
                </button>

                {signup ? (
                  <p className="mt-3 text-center text-[12.5px] leading-[18px] text-muted/80">
                    By continuing you agree to the{' '}
                    <a href="/terms" className="font-semibold text-brand-dark hover:underline">Terms</a> and{' '}
                    <a href="/privacy" className="font-semibold text-brand-dark hover:underline">Privacy Policy</a>.
                  </p>
                ) : null}

                <p className="mt-4 text-center text-[14px] text-muted">
                  {signup ? 'Already have an account? ' : 'New to NutBold? '}
                  <button type="button" onClick={() => onMode(signup ? 'login' : 'signup')} className="cursor-pointer font-semibold text-brand-dark hover:underline">
                    {signup ? 'Log in' : 'Start free trial'}
                  </button>
                </p>
                {signup && !shopStep ? (
                  <p className="mt-2 text-center text-[13px] text-muted">
                    Joining a team?{' '}
                    <a href={`${APP_URL}/register?join=1`} className="font-semibold text-brand-dark hover:underline">
                      Use your invite
                    </a>
                  </p>
                ) : null}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
