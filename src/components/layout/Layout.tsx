import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Outlet, useLocation } from 'react-router'

export function Layout() {
  const { pathname } = useLocation()
  const inverted = pathname === '/'
  return (
    <div className="min-h-dvh">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader inverted={inverted} />
      <main id="content">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
