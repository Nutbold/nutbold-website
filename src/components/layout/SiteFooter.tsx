import { NutBoldMark } from '@/components/brand/NutBoldMark'
import { SignupButton } from '@/components/ui/Buttons'
import { appLoginHref, appSignupHref, routes, site } from '@/config/site'
import { Link } from 'react-router'

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 rounded-3xl bg-white/5 px-6 py-8 ring-1 ring-white/10">
          <div>
            <p className="font-serif text-3xl">Try NutBold for 14 days.</p>
            <p className="mt-2 max-w-md text-sm text-white/70">
              No credit card. Sign up at {site.appUrl.replace('https://', '')}.
            </p>
          </div>
          <SignupButton kind="light" label="Start free trial" location="footer-band" />
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-14 sm:grid-cols-2 lg:grid-cols-5 lg:px-8">
        <div className="sm:col-span-2">
          <div className="flex items-center gap-2">
            <NutBoldMark className="h-8 w-8" />
            <p className="font-semibold">NutBold</p>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
            Field service software for Indian trades — quotes, visits, GST invoices, WhatsApp and a
            voice assistant. Operated by {site.operator}. Version {site.version}.
          </p>
          <p className="mt-3 text-sm">
            <Link to="/guides/field-service-software-india">Field service software in India</Link>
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
              <Link to={routes.pricing}>Pricing & trial</Link>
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
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li>
              <Link to={routes.forElectricians}>Electricians</Link>
            </li>
            <li>
              <Link to={routes.forPlumbers}>Plumbers</Link>
            </li>
            <li>
              <Link to={routes.forAc}>AC technicians</Link>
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
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-5 text-xs text-white/50 lg:px-8">
          <p>
            © {site.operator} · Legal updated {site.legalUpdated}
          </p>
          <p>Not for children under 13. Indian law applies.</p>
        </div>
      </div>
    </footer>
  )
}
