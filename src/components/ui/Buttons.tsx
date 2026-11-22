import { appLoginHref, appSignupHref, joinHref, trialHref, trialIsExternal } from '@/config/site'
import { trackAppAuthCta, trackJoinCta, trackTrialCta } from '@/lib/analytics'
import type { MouseEvent, ReactNode } from 'react'
import { useAuthPopup, type AuthMode } from '@/components/auth/AuthPopupProvider'
import { popupWanted } from '@/lib/appAuth'
import { Link } from 'react-router'

type Kind = 'primary' | 'light' | 'ghost' | 'ink'

const styles: Record<Kind, string> = {
  primary:
    'bg-gradient-to-br from-brand to-brand-dark text-white hover:brightness-105 shadow-[0_12px_28px_-12px_rgba(254,94,32,0.85)]',
  light: 'bg-white text-brand-dark hover:bg-paper shadow-[0_10px_24px_-14px_rgba(26,17,14,0.35)]',
  ghost: 'bg-transparent text-white ring-1 ring-white/35 hover:bg-white/10',
  ink: 'bg-ink text-white hover:bg-ink-soft',
}

export function ButtonLink({
  to,
  kind = 'primary',
  children,
  className = '',
  external,
  onClick,
}: {
  to: string
  kind?: Kind
  children: ReactNode
  className?: string
  external?: boolean
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[15px] font-semibold tracking-tight transition ${styles[kind]} ${className}`
  if (external || to.startsWith('http') || to.startsWith('mailto:')) {
    return (
      <a
        className={cls}
        href={to}
        rel={to.startsWith('http') ? 'noopener noreferrer' : undefined}
        onClick={onClick}
      >
        {children}
      </a>
    )
  }
  return (
    <Link className={cls} to={to} onClick={onClick}>
      {children}
    </Link>
  )
}

/** Desktop and tablet: open the sign-in popup instead of leaving the site. Phones follow the link. */
export function useAuthClick(mode: AuthMode, track: () => void) {
  const { openAuth } = useAuthPopup()
  return (e: MouseEvent<HTMLAnchorElement>) => {
    track()
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return
    if (!popupWanted()) return
    e.preventDefault()
    openAuth(mode)
  }
}

export function TrialButton({
  kind = 'primary',
  className,
  label = 'Start 14-day free trial',
  location = 'unknown',
}: {
  kind?: Kind
  className?: string
  label?: string
  location?: string
}) {
  const external = trialIsExternal()
  const openSignup = useAuthClick('signup', () => trackTrialCta(location))
  return (
    <ButtonLink
      to={external ? trialHref() : appSignupHref()}
      kind={kind}
      className={className}
      external
      onClick={external ? () => trackTrialCta(location) : openSignup}
    >
      {label}
    </ButtonLink>
  )
}

export function LoginButton({
  kind = 'ghost',
  className,
  label = 'Log in',
  location = 'unknown',
}: {
  kind?: Kind
  className?: string
  label?: string
  location?: string
}) {
  const open = useAuthClick('login', () => trackAppAuthCta(location, 'login'))
  return (
    <ButtonLink to={appLoginHref()} kind={kind} className={className} external onClick={open}>
      {label}
    </ButtonLink>
  )
}

export function SignupButton({
  kind = 'primary',
  className,
  label = 'Sign up',
  location = 'unknown',
}: {
  kind?: Kind
  className?: string
  label?: string
  location?: string
}) {
  const open = useAuthClick('signup', () => trackAppAuthCta(location, 'signup'))
  return (
    <ButtonLink to={appSignupHref()} kind={kind} className={className} external onClick={open}>
      {label}
    </ButtonLink>
  )
}

export function JoinButton({
  kind = 'ghost',
  className,
  location = 'unknown',
}: {
  kind?: Kind
  className?: string
  location?: string
}) {
  return (
    <ButtonLink to={joinHref()} kind={kind} className={className} onClick={() => trackJoinCta(location)}>
      Join a team
    </ButtonLink>
  )
}
