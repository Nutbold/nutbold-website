import { appLoginHref, appSignupHref, joinHref, trialHref, trialIsExternal } from '@/config/site'
import { trackAppAuthCta, trackJoinCta, trackTrialCta } from '@/lib/analytics'
import type { ReactNode } from 'react'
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
  onClick?: () => void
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
  return (
    <ButtonLink
      to={trialHref()}
      kind={kind}
      className={className}
      external={trialIsExternal()}
      onClick={() => trackTrialCta(location)}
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
  return (
    <ButtonLink
      to={appLoginHref()}
      kind={kind}
      className={className}
      external
      onClick={() => trackAppAuthCta(location, 'login')}
    >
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
  return (
    <ButtonLink
      to={appSignupHref()}
      kind={kind}
      className={className}
      external
      onClick={() => trackAppAuthCta(location, 'signup')}
    >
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
