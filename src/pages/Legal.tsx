import { Seo } from '@/components/Seo'
import { routes } from '@/config/site'
import {
  DELETE_ACCOUNT_STEPS,
  LEGAL_OPERATOR,
  LEGAL_UPDATED,
  PRIVACY_SECTIONS,
  TERMS_SECTIONS,
  type LegalSection,
} from '@/content/legal'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

function Doc({
  title,
  seoTitle,
  path,
  description,
  sections,
  extra,
}: {
  title: string
  seoTitle: string
  path: string
  description: string
  sections?: LegalSection[]
  extra?: ReactNode
}) {
  return (
    <>
      <Seo path={path} title={seoTitle} description={description} />
      <article className="mx-auto max-w-2xl px-5 pb-16 pt-28 lg:px-8">
        <p className="text-sm text-muted">
          <Link to={routes.home}>NutBold</Link>
        </p>
        <h1 className="mt-3 font-serif text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-muted">
          NutBold · {LEGAL_OPERATOR} · Updated {LEGAL_UPDATED}
        </p>
        {sections?.map((s) => (
          <section key={s.heading} className="mt-8">
            <h2 className="text-lg font-semibold">{s.heading}</h2>
            <p className="mt-2 leading-7 text-muted">{s.body}</p>
          </section>
        ))}
        {extra}
      </article>
    </>
  )
}

export function Privacy() {
  return (
    <Doc
      title="Privacy Policy"
      seoTitle="Privacy Policy — NutBold"
      path="/privacy"
      description="How Nextgen Datalabs (NutBold) handles business data in the NutBold app."
      sections={PRIVACY_SECTIONS}
      extra={
        <p className="mt-8 leading-7 text-muted">
          Account deletion: open NutBold → Profile → Delete account. You must be signed in. See also{' '}
          <Link className="text-electric-dark" to={routes.deleteAccount}>
            Delete account
          </Link>
          .
        </p>
      }
    />
  )
}

export function Terms() {
  return (
    <Doc
      title="Terms of Service"
      seoTitle="Terms of Service — NutBold"
      path="/terms"
      description="Terms of service for the NutBold field-service app, operated by Nextgen Datalabs (NutBold)."
      sections={TERMS_SECTIONS}
      extra={
        <p className="mt-8 leading-7 text-muted">
          Account deletion: open NutBold → Profile → Delete account. You must be signed in.
        </p>
      }
    />
  )
}

export function DeleteAccount() {
  return (
    <Doc
      title="Delete your NutBold account"
      seoTitle="Delete account — NutBold"
      path="/delete-account"
      description="How to delete a NutBold account from the Android app: Profile → Delete account. Public page, no login required."
      extra={
        <>
          <p className="mt-6 leading-7 text-muted">
            This is the public web URL for Google Play account deletion. You do not need to sign in
            on this website.
          </p>
          <ol className="mt-6 list-decimal space-y-2 pl-5 leading-7">
            {DELETE_ACCOUNT_STEPS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p className="mt-6 leading-7 text-muted">
            The owner’s deletion removes that business’s NutBold data. A team member’s deletion
            removes their login from the team.
          </p>
        </>
      }
    />
  )
}
