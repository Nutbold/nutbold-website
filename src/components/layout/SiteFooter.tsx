import { NutBoldMark } from '@/components/brand/NutBoldMark'
import { appLoginHref, appSignupHref, routes, site } from '@/config/site'
import { industries } from '@/content/industries'
import { Link } from 'react-router'
import { AppDownloadButtons } from '@/components/ui/AppDownload'

const linkClass = 'text-white/80 transition hover:text-white'

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <NutBoldMark className="h-8 w-8" />
            <p className="font-semibold">{site.name}</p>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-6 text-white/70">
            Quotes, jobs and GST invoices for Indian trades.
          </p>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">Get the Android app</p>
          <AppDownloadButtons location="footer" className="mt-3" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">Product</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a className={linkClass} href={appSignupHref()}>
                Start free trial
              </a>
            </li>
            <li>
              <a className={linkClass} href={appLoginHref()}>
                Log in
              </a>
            </li>
            <li>
              <Link className={linkClass} to={routes.features}>
                Features
              </Link>
            </li>
            <li>
              <Link className={linkClass} to={routes.pricing}>
                Pricing
              </Link>
            </li>
            <li>
              <Link className={linkClass} to={routes.guides}>
                Guides
              </Link>
            </li>
            <li>
              <Link className={linkClass} to={routes.contact}>
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">Industries</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm lg:grid-cols-1">
            {industries.map((item) => (
              <li key={item.id}>
                <Link className={linkClass} to={item.to}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="col-span-2 lg:col-span-1">
              <Link className="font-semibold text-white hover:underline" to={routes.industries}>
                All industries →
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">Legal</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link className={linkClass} to={routes.privacy}>
                Privacy
              </Link>
            </li>
            <li>
              <Link className={linkClass} to={routes.terms}>
                Terms
              </Link>
            </li>
            <li>
              <Link className={linkClass} to={routes.deleteAccount}>
                Delete account
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-4 text-xs text-white/50 lg:px-8">
          <p>© {new Date().getFullYear()} {site.name} · {site.operator.replace(/ \(NutBold\)$/, '')}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
