import { NutBoldMark } from '@/components/brand/NutBoldMark'
import { SignupButton } from '@/components/ui/Buttons'
import { appLoginHref, routes } from '@/config/site'
import { industries } from '@/content/industries'
import { trackAppAuthCta } from '@/lib/analytics'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

const links = [
  { to: routes.features, label: 'Features' },
  { to: routes.guides, label: 'Guides' },
  { to: routes.pricing, label: 'Pricing' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        scrolled || open
          ? 'border-b border-line/80 bg-white/92 shadow-[0_8px_30px_-24px_rgba(254,94,32,0.45)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <Link to={routes.home} className="flex items-center gap-2.5 font-semibold tracking-tight">
          <NutBoldMark className="h-9 w-9" />
          <span className="text-ink">NutBold</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium md:flex" aria-label="Primary">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-muted hover:text-ink ${isActive ? 'text-ink' : ''}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 text-muted hover:text-ink"
              aria-haspopup="true"
            >
              Industries
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <div className="invisible absolute right-0 top-full z-20 w-[340px] pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="grid grid-cols-2 gap-0.5 rounded-2xl border border-line bg-white p-2 shadow-[0_18px_40px_-28px_rgba(26,17,14,0.45)]">
                {industries.map((t) => (
                  <Link
                    key={t.id}
                    to={t.to}
                    className="rounded-xl px-3 py-2 text-sm text-ink hover:bg-paper"
                  >
                    {t.label}
                  </Link>
                ))}
                <Link
                  to={routes.industries}
                  className="col-span-2 rounded-xl px-3 py-2 text-sm font-semibold text-brand-dark hover:bg-paper"
                >
                  All industries →
                </Link>
              </div>
            </div>
          </div>
          <a
            href={appLoginHref()}
            className="text-sm font-semibold text-ink hover:text-brand-dark"
            onClick={() => trackAppAuthCta('header', 'login')}
          >
            Log in
          </a>
          <SignupButton className="!px-4 !py-2 text-sm" label="Start free trial" location="header" />
        </nav>
        <button
          type="button"
          className="text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
          <span className="sr-only">Menu</span>
        </button>
      </div>
      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-white px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium" aria-label="Mobile">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className="py-1 text-ink">
                {l.label}
              </NavLink>
            ))}
            <p className="pt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              Industries
            </p>
            {industries.map((t) => (
              <NavLink key={t.id} to={t.to} className="py-1 text-ink">
                {t.label}
              </NavLink>
            ))}
            <a
              href={appLoginHref()}
              className="py-1 text-ink"
              onClick={() => trackAppAuthCta('header-mobile', 'login')}
            >
              Log in
            </a>
            <SignupButton className="mt-1" label="Start free trial" location="header-mobile" />
            <Link to={routes.join} className="py-1 text-sm text-muted">
              Joining a team?
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
