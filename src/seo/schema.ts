import { absoluteUrl, CONTACT_EMAIL, PLAY_STORE_URL, site } from '@/config/site'
import type { SeoPage } from '@/seo/catalog'

export function organizationGraph() {
  return {
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.operator,
    legalName: site.operator,
    alternateName: ['NutBold', 'Nextgen Datalabs'],
    url: site.url,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/brand/icon.png'),
      width: 1024,
      height: 1024,
    },
    image: absoluteUrl('/brand/og.svg'),
    description: site.oneLiner,
    areaServed: { '@type': 'Country', name: 'India' },
    knowsAbout: [
      'Field service management',
      'GST invoices',
      'Job cards',
      'Technician scheduling',
    ],
    ...(CONTACT_EMAIL
      ? { email: CONTACT_EMAIL, contactPoint: { '@type': 'ContactPoint', email: CONTACT_EMAIL, contactType: 'customer support', areaServed: 'IN' } }
      : {}),
  }
}

export function websiteGraph() {
  return {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.oneLiner,
    inLanguage: 'en-IN',
    publisher: { '@id': `${site.url}/#organization` },
  }
}

export function softwareGraph() {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${site.url}/#app`,
    name: site.name,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Field service management',
    operatingSystem: 'Android',
    countriesSupported: 'IN',
    description: site.oneLiner,
    softwareVersion: site.version,
    url: site.url,
    image: absoluteUrl('/brand/icon.png'),
    featureList: [
      'Voice quotations',
      'WhatsApp follow-up',
      'Job cards and site visits',
      'GST tax invoices',
      'UPI and cash payment records',
    ],
    author: { '@id': `${site.url}/#organization` },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
      description: '14-day free trial. No credit card required. Paid subscription plans coming soon.',
      availability: 'https://schema.org/OnlineOnly',
    },
    ...(PLAY_STORE_URL ? { installUrl: PLAY_STORE_URL, downloadUrl: PLAY_STORE_URL } : {}),
  }
}

export function breadcrumbList(page: SeoPage) {
  const crumbs = page.breadcrumbs.length >= 2 ? page.breadcrumbs : [{ name: 'Home', path: '/' }, ...page.breadcrumbs.filter((b) => b.path !== '/')]
  if (crumbs.length < 2) return null
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      ...(i < crumbs.length - 1 ? { item: absoluteUrl(c.path) } : {}),
    })),
  }
}

export function webPageGraph(page: SeoPage) {
  const isArticle = page.ogType === 'article'
  return {
    '@type': isArticle ? 'Article' : 'WebPage',
    '@id': `${absoluteUrl(page.path)}#webpage`,
    url: absoluteUrl(page.path),
    name: page.title,
    headline: page.title,
    description: page.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${site.url}/#website` },
    about: { '@id': `${site.url}/#app` },
    ...(page.published ? { datePublished: page.published } : {}),
    ...(page.modified ? { dateModified: page.modified } : {}),
    ...(isArticle
      ? {
          author: { '@id': `${site.url}/#organization` },
          publisher: { '@id': `${site.url}/#organization` },
        }
      : {}),
  }
}

export function graphFor(page: SeoPage) {
  const graph: object[] = [organizationGraph(), websiteGraph(), softwareGraph(), webPageGraph(page)]
  const crumbs = breadcrumbList(page)
  if (crumbs) graph.push(crumbs)
  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}
