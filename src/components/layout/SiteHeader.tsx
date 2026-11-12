import { NutBoldMark } from '@/components/brand/NutBoldMark'
import { SignupButton } from '@/components/ui/Buttons'
import { appLoginHref, routes } from '@/config/site'
import { industries, industryGroups, industriesInGroup, productNav } from '@/content/industries'
import { trackAppAuthCta } from '@/lib/analytics'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

type Mega = 'product' | 'industries' | null

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [mega, setMega] = useState<Mega>(null)
  const [mobileSection, setMobileSection] = useState<'product' | 'industries' | null>(null)
  const closeTimer = useRef<number>(0)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
    setMega(null)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMega(null)
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const showMega = (id: Mega) => {
    window.clearTimeout(closeTimer.current)
    setMega(id)
  }

  const hideMega = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setMega(null), 140)
  }

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white"
      onMouseLeave={hideMega}
    >
      <div className="mx-auto flex h-[64px] max-w-7xl items-center gap-4 px-5 lg:px-8">
        <Link to={routes.home} className="flex shrink-0 items-center gap-2.5 font-semibold tracking-tight">
          <NutBoldMark className="h-8 w-8" />
          <span className="text-ink">NutBold</span>
        </Link>

        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 text-[15px] font-medium lg:flex"
          aria-label="Primary"
        >
          <MegaTrigger
            label="Product"
            active={mega === 'product'}
            onEnter={() => showMega('product')}
            onClick={() => setMega(mega === 'product' ? null : 'product')}
          />
          <MegaTrigger
            label="Industries"
            active={mega === 'industries'}
            onEnter={() => showMega('industries')}
            onClick={() => setMega(mega === 'industries' ? null : 'industries')}
          />
          <NavLink
            to={routes.guides}
            className={({ isActive }) =>
              `rounded-full px-3 py-2 text-muted hover:text-ink ${isActive ? 'text-ink' : ''}`
            }
            onMouseEnter={hideMega}
          >
            Guides
          </NavLink>
          <NavLink
            to={routes.pricing}
            className={({ isActive }) =>
              `rounded-full px-3 py-2 text-muted hover:text-ink ${isActive ? 'text-ink' : ''}`
            }
            onMouseEnter={hideMega}
          >
            Pricing
          </NavLink>
        </nav>

        <div className="ml-auto hidden items-center gap-5 lg:flex">
          <a
            href={appLoginHref()}
            className="text-sm font-semibold text-ink hover:text-brand-dark"
            onClick={() => trackAppAuthCta('header', 'login')}
            onMouseEnter={hideMega}
          >
            Log in
          </a>
          <SignupButton className="!px-4 !py-2 text-sm" label="Start free trial" location="header" />
        </div>

        <button
          type="button"
          className="ml-auto text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
          <span className="sr-only">Menu</span>
        </button>
      </div>

      {mega === 'product' ? (
        <MegaPanel onEnter={() => showMega('product')}>
          <div className="grid grid-cols-3 gap-0">
            {productNav.map((col, i) => (
              <div
                key={col.label}
                className={`px-6 py-6 ${i > 0 ? 'border-l border-line' : ''}`}
              >
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
                  {col.label}
                </p>
                <ul className="mt-4 space-y-4">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <Link to={item.to} className="group block">
                        <p className="text-[15px] font-semibold text-ink group-hover:text-brand-dark">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-[13px] leading-5 text-muted">{item.hint}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <MegaFooter to={routes.features} label="See all features" />
        </MegaPanel>
      ) : null}

      {mega === 'industries' ? (
        <MegaPanel onEnter={() => showMega('industries')}>
          <div className="grid grid-cols-5 gap-0">
            {industryGroups.map((group, i) => (
              <div
                key={group}
                className={`px-5 py-6 ${i > 0 ? 'border-l border-line' : ''}`}
              >
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
                  {group}
                </p>
                <ul className="mt-4 space-y-4">
                  {industriesInGroup(group).map((item) => (
                    <li key={item.id}>
                      <Link to={item.to} className="group block">
                        <p className="text-[15px] font-semibold text-ink group-hover:text-brand-dark">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-[13px] leading-5 text-muted">{item.hint}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <MegaFooter to={routes.industries} label="See all industries" />
        </MegaPanel>
      ) : null}

      {open ? (
        <div
          id="mobile-nav"
          className="flex min-h-[calc(100dvh-64px)] max-h-[calc(100dvh-64px)] flex-col overflow-y-auto border-t border-line bg-white lg:hidden"
        >
          <nav className="flex flex-col px-5 py-3" aria-label="Mobile">
            <MobileAccordion
              label="Product"
              open={mobileSection === 'product'}
              onToggle={() => setMobileSection(mobileSection === 'product' ? null : 'product')}
            >
              {productNav.flatMap((col) =>
                col.items.map((item) => (
                  <Link key={item.label} to={item.to} className="block py-2">
                    <p className="text-[15px] font-semibold text-ink">{item.label}</p>
                    <p className="text-[13px] text-muted">{item.hint}</p>
                  </Link>
                )),
              )}
            </MobileAccordion>
            <MobileAccordion
              label="Industries"
              open={mobileSection === 'industries'}
              onToggle={() =>
                setMobileSection(mobileSection === 'industries' ? null : 'industries')
              }
            >
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 pb-2">
                {industries.map((t) => (
                  <Link key={t.id} to={t.to} className="rounded-lg py-2 text-[14px] font-medium text-ink">
                    {t.label}
                  </Link>
                ))}
              </div>
              <Link to={routes.industries} className="block py-2 text-[14px] font-semibold text-brand-dark">
                See all industries →
              </Link>
            </MobileAccordion>
            <Link to={routes.guides} className="border-b border-line py-3.5 text-[16px] font-medium text-ink">
              Guides
            </Link>
            <Link to={routes.pricing} className="border-b border-line py-3.5 text-[16px] font-medium text-ink">
              Pricing
            </Link>
            <a
              href={appLoginHref()}
              className="py-3.5 text-[16px] font-medium text-ink"
              onClick={() => trackAppAuthCta('header-mobile', 'login')}
            >
              Log in
            </a>
          </nav>
          <div className="sticky bottom-0 mt-auto border-t border-line bg-white px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <SignupButton className="w-full" label="Start free trial" location="header-mobile" />
          </div>
        </div>
      ) : null}
    </header>
  )
}

function MegaTrigger({
  label,
  active,
  onEnter,
  onClick,
}: {
  label: string
  active: boolean
  onEnter: () => void
  onClick: () => void
}) {
  return (
    <button
      type="button"
      className={`inline-flex items-center gap-1 rounded-full px-3 py-2 ${
        active ? 'text-ink' : 'text-muted hover:text-ink'
      }`}
      aria-expanded={active}
      onMouseEnter={onEnter}
      onClick={onClick}
    >
      {label}
      <ChevronDown className={`h-3.5 w-3.5 transition ${active ? 'rotate-180' : ''}`} />
    </button>
  )
}

function MegaPanel({ children, onEnter }: { children: ReactNode; onEnter: () => void }) {
  return (
    <div
      className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-[0_24px_48px_-28px_rgba(26,17,14,0.35)] lg:block"
      onMouseEnter={onEnter}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </div>
  )
}

function MegaFooter({ to, label }: { to: string; label: string }) {
  return (
    <div className="flex items-center justify-between border-t border-line px-6 py-3.5">
      <Link to={to} className="text-[14px] font-semibold text-brand-dark hover:underline">
        {label} →
      </Link>
      <p className="text-[13px] text-muted">14-day trial · ₹0 · no card</p>
    </div>
  )
}

function MobileAccordion({
  label,
  open,
  onToggle,
  children,
}: {
  label: string
  open: boolean
  onToggle: () => void
  children: ReactNode
}) {
  return (
    <div className="border-b border-line">
      <button
        type="button"
        className="flex w-full items-center justify-between py-3.5 text-left text-[16px] font-medium text-ink"
        aria-expanded={open}
        onClick={onToggle}
      >
        {label}
        <ChevronDown className={`h-4 w-4 text-muted transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open ? <div className="pb-3">{children}</div> : null}
    </div>
  )
}
