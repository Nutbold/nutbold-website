import { GA_ID } from '@/lib/analytics'
import { useEffect } from 'react'
import { useLocation } from 'react-router'

export function Analytics() {
  const location = useLocation()

  useEffect(() => {
    if (!GA_ID || typeof window.gtag !== 'function') return
    window.gtag('event', 'page_view', {
      page_path: location.pathname + location.search + location.hash,
      page_title: document.title,
    })
  }, [location.pathname, location.search, location.hash])

  return null
}

export function AnalyticsScripts() {
  useEffect(() => {
    if (!GA_ID || document.getElementById('ga4-src')) return
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args)
    }
    window.gtag('js', new Date())
    window.gtag('config', GA_ID, { anonymize_ip: true, send_page_view: false })
    const s = document.createElement('script')
    s.id = 'ga4-src'
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
    document.head.appendChild(s)
  }, [])
  return null
}
