import { Analytics, AnalyticsScripts } from '@/components/Analytics'
import { Layout } from '@/components/layout/Layout'
import { Contact } from '@/pages/Contact'
import { Features } from '@/pages/Features'
import { GuidesIndex } from '@/pages/GuidesIndex'
import { Home } from '@/pages/Home'
import { Industries } from '@/pages/Industries'
import { DeleteAccount, Privacy, Terms } from '@/pages/Legal'
import { NotFound } from '@/pages/NotFound'
import { Pricing } from '@/pages/Pricing'
import { FieldServiceIndia } from '@/pages/guides/FieldServiceIndia'
import { GstElectricians } from '@/pages/guides/GstElectricians'
import { JobCards } from '@/pages/guides/JobCards'
import { RecordUpi } from '@/pages/guides/RecordUpi'
import { WhatsappQuotes } from '@/pages/guides/WhatsappQuotes'
import { AcTechnicians } from '@/pages/trades/AcTechnicians'
import { Electricians } from '@/pages/trades/Electricians'
import { Plumbers } from '@/pages/trades/Plumbers'
import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, useLocation } from 'react-router'
import './index.css'

function ScrollToHash() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
      return
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function Root() {
  return (
    <>
      <ScrollToHash />
      <AnalyticsScripts />
      <Analytics />
      <Layout />
    </>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'features', Component: Features },
      { path: 'pricing', Component: Pricing },
      { path: 'industries', Component: Industries },
      { path: 'privacy', Component: Privacy },
      { path: 'terms', Component: Terms },
      { path: 'delete-account', Component: DeleteAccount },
      { path: 'contact', Component: Contact },
      { path: 'guides', Component: GuidesIndex },
      { path: 'guides/field-service-software-india', Component: FieldServiceIndia },
      { path: 'guides/gst-invoice-for-electricians', Component: GstElectricians },
      { path: 'guides/whatsapp-quotations-for-service-shops', Component: WhatsappQuotes },
      { path: 'guides/job-cards-and-site-visits', Component: JobCards },
      { path: 'guides/record-upi-without-collecting-it', Component: RecordUpi },
      { path: 'for/electricians', Component: Electricians },
      { path: 'for/plumbers', Component: Plumbers },
      { path: 'for/ac-technicians', Component: AcTechnicians },
      { path: '*', Component: NotFound },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
