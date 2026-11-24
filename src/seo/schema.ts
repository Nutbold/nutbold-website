import { absoluteUrl, APP_URL, CONTACT_EMAIL, PLAY_STORE_URL, site } from '@/config/site'
import { faqs as homeFaqs } from '@/content/faq'
import type { SeoPage } from '@/seo/catalog'

const OG_IMAGE = {
  '@type': 'ImageObject',
  url: absoluteUrl('/brand/og.png'),
  width: 1200,
  height: 630,
}

export function organizationGraph() {
  return {
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.name,
    legalName: 'Nextgen Datalabs',
    alternateName: ['Nextgen Datalabs', 'NutBold field service software'],
    url: `${site.url}/`,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/brand/icon.png'),
      width: 1024,
      height: 1024,
    },
    image: OG_IMAGE,
    description: site.oneLiner,
    areaServed: { '@type': 'Country', name: 'India' },
    knowsAbout: [
      'Field service management',
      'GST invoices',
      'GST quotations',
      'Job cards',
      'Technician scheduling',
      'Annual maintenance contracts (AMC)',
    ],
    ...(CONTACT_EMAIL
      ? {
          email: CONTACT_EMAIL,
          contactPoint: {
            '@type': 'ContactPoint',
            email: CONTACT_EMAIL,
            contactType: 'customer support',
            areaServed: 'IN',
            availableLanguage: ['en', 'hi'],
          },
        }
      : {}),
  }
}

export function websiteGraph() {
  return {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: `${site.url}/`,
    name: site.name,
    alternateName: 'NutBold field service software',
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
    operatingSystem: 'Android, Web browser',
    countriesSupported: 'IN',
    inLanguage: 'en-IN',
    description: site.oneLiner,
    url: `${site.url}/`,
    image: OG_IMAGE,
    featureList: [
      'Voice quotations in Indian languages',
      'GST quotations and tax invoices with GSTIN, HSN/SAC, CGST/SGST and IGST',
      'WhatsApp quote follow-up',
      'Job cards, technician scheduling and site visits',
      'Customer signature and photos on the job',
      'Recurring AMC visits',
      'UPI, cash and bank payment records',
      'Team roles: owner, admin, supervisor, technician',
    ],
    publisher: { '@id': `${site.url}/#organization` },
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: '299',
      highPrice: '1999',
      priceCurrency: 'INR',
      offerCount: 3,
      description: 'Standard ₹299, Professional ₹799 and Premium ₹1,999 per month plus 18% GST. 14-day free trial, no card required.',
      url: absoluteUrl('/pricing'),
      availability: 'https://schema.org/OnlineOnly',
    },
    ...(PLAY_STORE_URL ? { installUrl: PLAY_STORE_URL, downloadUrl: PLAY_STORE_URL } : { installUrl: `${APP_URL}/register` }),
  }
}

export function breadcrumbList(page: SeoPage) {
  const crumbs = page.breadcrumbs
  if (crumbs.length < 2) return null
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(page.path)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  }
}

export function webPageGraph(page: SeoPage) {
  const isArticle = page.ogType === 'article'
  const url = absoluteUrl(page.path)
  return {
    '@type': isArticle ? 'Article' : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    headline: page.title.replace(/ — NutBold$/, ''),
    description: page.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${site.url}/#website` },
    about: { '@id': `${site.url}/#app` },
    image: OG_IMAGE,
    primaryImageOfPage: OG_IMAGE,
    ...(page.breadcrumbs.length >= 2 ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    ...(page.published ? { datePublished: page.published } : {}),
    ...(page.modified ? { dateModified: page.modified } : {}),
    ...(isArticle
      ? {
          author: { '@id': `${site.url}/#organization` },
          publisher: { '@id': `${site.url}/#organization` },
          mainEntityOfPage: url,
          keywords: [page.primaryKeyword, ...page.secondaryKeywords].join(', '),
        }
      : {}),
  }
}

/** FAQPage only where the same questions are visible on the page. */
export function faqsFor(page: SeoPage) {
  if (page.path === '/') return homeFaqs
  return page.faqs || []
}

function faqGraph(page: SeoPage) {
  const items = faqsFor(page)
  if (!items.length) return null
  return {
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(page.path)}#faq`,
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function graphFor(page: SeoPage) {
  const graph: object[] = [organizationGraph(), websiteGraph(), softwareGraph(), webPageGraph(page)]
  const crumbs = breadcrumbList(page)
  if (crumbs) graph.push(crumbs)
  const faq = faqGraph(page)
  if (faq) graph.push(faq)
  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}
