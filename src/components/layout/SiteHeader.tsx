import { NutBoldMark } from '@/components/brand/NutBoldMark'
import { SignupButton } from '@/components/ui/Buttons'
import { appLoginHref, routes } from '@/config/site'
import { trackAppAuthCta } from '@/lib/analytics'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

const links = [
  { to: routes.features, label: 'Features' },
  { to: routes.guides, label: 'Guides' },
  { to: routes.pricing, label: 'Pricing' },
  { to: routes.contact, label: 'Contact' },
]

export function SiteHeader({ inverted = false }: { inverted?: boolean }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled || open || !inverted

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        solid
          ? 'border-b border-line/80 bg-cream/92 shadow-[0_8px_30px_-24px_rgba(254,94,32,0.45)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <Link to={routes.home} className="flex items-center gap-2.5 font-semibold tracking-tight">
          <NutBoldMark className="h-9 w-9" />
          <span className={solid ? 'text-ink' : 'text-white drop-shadow-sm'}>NutBold</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium md:flex" aria-label="Primary">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `${solid ? 'text-muted hover:text-ink' : 'text-white/75 hover:text-white'} ${
                  isActive ? (solid ? 'text-ink' : 'text-white') : ''
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a
            href={appLoginHref()}
            className={`text-sm font-semibold ${solid ? 'text-ink hover:text-brand-dark' : 'text-white hover:text-white'}`}
            onClick={() => trackAppAuthCta('header', 'login')}
          >
            Log in
          </a>
          <SignupButton kind={solid ? 'primary' : 'light'} className="!px-4 !py-2 text-sm" location="header" />
        </nav>
        <button
          type="button"
          className={`md:hidden ${solid ? 'text-ink' : 'text-white drop-shadow-sm'}`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
          <span className="sr-only">Menu</span>
        </button>
      </div>
      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-cream px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium" aria-label="Mobile">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className="py-1 text-ink">
                {l.label}
              </NavLink>
            ))}
            <a
              href={appLoginHref()}
              className="py-1 text-ink"
              onClick={() => trackAppAuthCta('header-mobile', 'login')}
            >
              Log in
            </a>
            <SignupButton className="mt-1" location="header-mobile" />
            <Link to={routes.join} className="py-1 text-sm text-muted">
              Joining a team?
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
