import { absoluteUrl, site } from '@/config/site'
import { OG_IMAGE, OG_IMAGE_ALT } from '@/seo/head'
import { graphFor } from '@/seo/schema'
import { pageByPath, type SeoPage } from '@/seo/catalog'
import { useEffect } from 'react'

type Props = {
  path: string
  title?: string
  description?: string
  ogTitle?: string
  noIndex?: boolean
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${attr}="${key}"]`
  let el = document.head.querySelector(selector) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string, extra?: Record<string, string>) {
  const hreflang = extra?.hreflang
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`
  let el = document.head.querySelector(selector) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
  if (extra) {
    for (const [k, v] of Object.entries(extra)) el.setAttribute(k, v)
  }
}

function applyPage(page: SeoPage, overrides?: Props) {
  const title = overrides?.title || page.title
  const description = overrides?.description || page.description
  const ogTitle = overrides?.ogTitle || page.ogTitle || title
  const url = absoluteUrl(page.path)
  const image = absoluteUrl(OG_IMAGE)
  const indexable = page.index && !overrides?.noIndex

  document.title = title
  document.documentElement.lang = 'en-IN'

  upsertMeta('name', 'description', description)
  const gsc = (import.meta.env.VITE_GSC_VERIFICATION || '').trim()
  if (gsc) upsertMeta('name', 'google-site-verification', gsc)
  upsertMeta('name', 'robots', indexable ? 'index, follow, max-image-preview:large, max-snippet:-1' : 'noindex, nofollow')
  upsertMeta('property', 'og:type', page.ogType || 'website')
  upsertMeta('property', 'og:site_name', site.name)
  upsertMeta('property', 'og:locale', 'en_IN')
  upsertMeta('property', 'og:title', ogTitle)
  upsertMeta('property', 'og:description', description)
  upsertMeta('property', 'og:url', url)
  upsertMeta('property', 'og:image', image)
  upsertMeta('property', 'og:image:alt', OG_IMAGE_ALT)
  upsertMeta('name', 'twitter:card', 'summary_large_image')
  upsertMeta('name', 'twitter:title', ogTitle)
  upsertMeta('name', 'twitter:description', description)
  upsertMeta('name', 'twitter:image', image)
  upsertLink('canonical', url)
  upsertLink('alternate', url, { hreflang: 'en-IN' })
  upsertLink('alternate', url, { hreflang: 'x-default' })

  // Prerendered pages ship their JSON-LD inline; reuse that block instead of adding a second one.
  let json = document.getElementById('nutbold-jsonld') || document.head.querySelector('script[type="application/ld+json"]')
  if (!json) {
    json = document.createElement('script')
    json.id = 'nutbold-jsonld'
    json.setAttribute('type', 'application/ld+json')
    document.head.appendChild(json)
  }
  json.textContent = JSON.stringify(graphFor(page))
}

export function Seo(props: Props) {
  useEffect(() => {
    const page = pageByPath(props.path) || {
      path: props.path,
      title: props.title || 'NutBold',
      description: props.description || site.oneLiner,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: props.title || 'Page', path: props.path },
      ],
      primaryKeyword: '',
      secondaryKeywords: [],
      intent: 'navigational' as const,
      cluster: 'other',
      index: !props.noIndex,
    }
    applyPage(page, props)
  }, [props.path, props.title, props.description, props.ogTitle, props.noIndex])
  return null
}
