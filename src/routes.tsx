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
import { AmcContracts } from '@/pages/guides/AmcContracts'
import { BillingVsFieldService } from '@/pages/guides/BillingVsFieldService'
import { FieldServiceIndia } from '@/pages/guides/FieldServiceIndia'
import { GstElectricians } from '@/pages/guides/GstElectricians'
import { JobCards } from '@/pages/guides/JobCards'
import { QuotationFormat } from '@/pages/guides/QuotationFormat'
import { RecordUpi } from '@/pages/guides/RecordUpi'
import { WhatsappQuotes } from '@/pages/guides/WhatsappQuotes'
import { AcTechnicians } from '@/pages/trades/AcTechnicians'
import { CctvInstallers } from '@/pages/trades/CctvInstallers'
import { Electricians } from '@/pages/trades/Electricians'
import { ApplianceRepair } from '@/pages/trades/ApplianceRepair'
import { PestControl } from '@/pages/trades/PestControl'
import { RoWater } from '@/pages/trades/RoWater'
import { Plumbers } from '@/pages/trades/Plumbers'
import { SolarInstallers } from '@/pages/trades/SolarInstallers'
import { useEffect } from 'react'
import { useLocation, type RouteObject } from 'react-router'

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

/** Shared by the browser router (main.tsx) and the build-time prerender (entry-server.tsx). */
export const routes: RouteObject[] = [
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
      { path: 'guides/amc-contracts-for-service-businesses', Component: AmcContracts },
      { path: 'guides/gst-quotation-format', Component: QuotationFormat },
      { path: 'guides/billing-app-vs-field-service-app', Component: BillingVsFieldService },
      { path: 'for/electricians', Component: Electricians },
      { path: 'for/plumbers', Component: Plumbers },
      { path: 'for/ac-technicians', Component: AcTechnicians },
      { path: 'for/solar-installers', Component: SolarInstallers },
      { path: 'for/cctv-installers', Component: CctvInstallers },
      { path: 'for/pest-control', Component: PestControl },
      { path: 'for/ro-water-purifier', Component: RoWater },
      { path: 'for/appliance-repair', Component: ApplianceRepair },
      { path: '*', Component: NotFound },
    ],
  },
]
