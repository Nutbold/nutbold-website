import { NutBoldMark } from '@/components/brand/NutBoldMark'
import { appLoginHref, appSignupHref, routes, site } from '@/config/site'
import { industries } from '@/content/industries'
import { Link } from 'react-router'

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <NutBoldMark className="h-8 w-8" />
            <p className="font-semibold">{site.name}</p>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-6 text-white/70">
            Quotes, jobs and GST invoices for Indian trades.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">Product</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li>
              <a href={appSignupHref()}>Start free trial</a>
            </li>
            <li>
              <a href={appLoginHref()}>Log in</a>
            </li>
            <li>
              <Link to={routes.features}>Features</Link>
            </li>
            <li>
              <Link to={routes.pricing}>Pricing</Link>
            </li>
            <li>
              <Link to={routes.guides}>Guides</Link>
            </li>
            <li>
              <Link to={routes.contact}>Contact</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">Industries</p>
          <ul className="mt-3 grid grid-cols-1 gap-y-2 text-sm text-white/80 sm:grid-cols-2 lg:grid-cols-1">
            {industries.slice(0, 6).map((item) => (
              <li key={item.id}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link to={routes.industries} className="font-semibold text-white">
                All industries →
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">Legal</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li>
              <Link to={routes.privacy}>Privacy</Link>
            </li>
            <li>
              <Link to={routes.terms}>Terms</Link>
            </li>
            <li>
              <Link to={routes.deleteAccount}>Delete account</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-4 text-xs text-white/50 lg:px-8">
          <p>© {site.name}</p>
        </div>
      </div>
    </footer>
  )
}
