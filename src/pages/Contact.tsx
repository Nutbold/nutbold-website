import { Seo } from '@/components/Seo'
import { APK_URL, APP_URL, CONTACT_EMAIL, FORMSPREE_ID, contactConfigured, routes } from '@/config/site'
import { trackContact } from '@/lib/analytics'
import { Link } from 'react-router'
import { useState, type FormEvent } from 'react'

export function Contact() {
  const [sent, setSent] = useState(false)
  const formspree = FORMSPREE_ID ? `https://formspree.io/f/${FORMSPREE_ID}` : ''

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    if (formspree) return
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '')
    const email = String(data.get('email') || '')
    const message = String(data.get('message') || '')
    if (CONTACT_EMAIL) {
      const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('NutBold website')}&body=${encodeURIComponent(`${name} <${email}>\n\n${message}`)}`
      trackContact('mailto')
      window.location.href = href
      setSent(true)
      return
    }
    setSent(true)
  }

  return (
    <>
      <Seo path="/contact" />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-28 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand">Contact</p>
          <h1 className="mt-3 font-serif text-5xl">Nextgen Datalabs (NutBold)</h1>
          <p className="mt-4 max-w-xl leading-7 text-muted">
            Operator of the NutBold field-service Android app — jobs, visits, quotes, GST invoices,
            receipts and team. This website is the public home for the product and Play Store legal
            URLs.
          </p>
          <ul className="mt-8 space-y-3 text-sm leading-6">
            <li>
              Account deletion:{' '}
              <Link className="font-semibold text-electric-dark" to={routes.deleteAccount}>
                Profile → Delete account
              </Link>
            </li>
            <li>
              <Link className="font-semibold text-electric-dark" to={routes.privacy}>
                Privacy Policy
              </Link>
              {' · '}
              <Link className="font-semibold text-electric-dark" to={routes.terms}>
                Terms of Service
              </Link>
            </li>
            <li>
              {contactConfigured() ? (
                <>
                  Email:{' '}
                  <a
                    className="font-semibold text-electric-dark"
                    href={`mailto:${CONTACT_EMAIL}`}
                    onClick={() => trackContact('mailto')}
                  >
                    {CONTACT_EMAIL}
                  </a>
                </>
              ) : (
                <>Write to the contact email on the Google Play listing once the app is published.</>
              )}
            </li>
            <li>
              Get the app:{' '}
              <a className="font-semibold text-electric-dark" href={APK_URL}>
                Download the Android APK
              </a>{' '}
              or{' '}
              <a className="font-semibold text-electric-dark" href={`${APP_URL}/register`}>
                open the web app
              </a>
              .
            </li>
          </ul>
        </div>
        <div className="surface-card p-6 md:p-8">
          <h2 className="font-serif text-2xl">Write to the operator</h2>
          {!contactConfigured() && !formspree ? (
            <p className="mt-3 text-sm leading-6 text-muted">
              A public contact email is not published on this website yet. Use the contact on the
              Google Play listing once NutBold is live, or ask the operator to add the site email
              and redeploy.
            </p>
          ) : sent ? (
            <p className="mt-4 text-sm leading-6">
              Your mail app should have opened. If it did not, write to {CONTACT_EMAIL || 'the Play listing contact'}.
            </p>
          ) : (
            <form className="mt-5 space-y-4" action={formspree || undefined} method={formspree ? 'POST' : undefined} onSubmit={onSubmit}>
              <label className="block text-sm">
                Name
                <input required name="name" id="contact-name" autoComplete="name" className="mt-1 w-full rounded-lg border border-line bg-cream px-3 py-2" />
              </label>
              <label className="block text-sm">
                Email
                <input required type="email" name="email" id="contact-email" autoComplete="email" className="mt-1 w-full rounded-lg border border-line bg-cream px-3 py-2" />
              </label>
              <label className="block text-sm">
                Message
                <textarea required name="message" id="contact-message" rows={5} className="mt-1 w-full rounded-lg border border-line bg-cream px-3 py-2" />
              </label>
              <button type="submit" className="rounded-full bg-gradient-to-br from-brand to-brand-dark px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(254,94,32,0.85)]">
                {formspree ? 'Send' : contactConfigured() ? 'Open email' : 'Unavailable'}
              </button>
              <p className="text-xs text-muted">
                Do not send passwords, GSTIN copies you would not put in email, or customer lists.
              </p>
            </form>
          )}
        </div>
      </div>
    </>
  )
}
