import { Seo } from '@/components/Seo'
import { ButtonLink } from '@/components/ui/Buttons'
import { routes } from '@/config/site'

export function NotFound() {
  return (
    <>
      <Seo
        path="/404"
        title="Page not found — NutBold"
        description="This NutBold page does not exist."
        noIndex
      />
      <div className="mx-auto max-w-xl px-5 pb-24 pt-32 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">404</p>
        <h1 className="mt-3 font-serif text-5xl">This page is not on the job card.</h1>
        <p className="mt-4 text-muted">The URL does not match a published NutBold page.</p>
        <div className="mt-8 flex justify-center gap-3">
          <ButtonLink to={routes.home} kind="ink">
            Home
          </ButtonLink>
          <ButtonLink to={routes.contact} kind="primary">
            Contact
          </ButtonLink>
        </div>
      </div>
    </>
  )
}
