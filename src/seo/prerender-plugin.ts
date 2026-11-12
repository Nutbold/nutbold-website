import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import type { Plugin } from 'vite'
import { indexedPages, type SeoPage } from './catalog'

function siteUrl() {
  return (process.env.VITE_SITE_URL || 'https://nutbold.com').replace(/\/+$/, '')
}

function abs(path: string) {
  return path === '/' ? `${siteUrl()}/` : `${siteUrl()}${path}`
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function replaceAttr(html: string, tag: 'meta' | 'link', attr: string, key: string, field: string, value: string) {
  const re = new RegExp(`<${tag}\\s[^>]*${attr}="${key}"[^>]*>`, 'i')
  const next =
    tag === 'meta'
      ? `<meta ${attr}="${key}" ${field}="${value}" />`
      : `<link ${attr}="${key}" ${field}="${value}" />`
  if (re.test(html)) return html.replace(re, next)
  return html.replace('</head>', `    ${next}\n  </head>`)
}

function replaceLinkHreflang(html: string, lang: string, href: string) {
  const re = new RegExp(`<link rel="alternate" href="[^"]*" hreflang="${lang}" />`)
  const next = `<link rel="alternate" href="${href}" hreflang="${lang}" />`
  if (re.test(html)) return html.replace(re, next)
  return html.replace('</head>', `    ${next}\n  </head>`)
}

function jsonLdFor(page: SeoPage) {
  const url = abs(page.path)
  const origin = siteUrl()
  const isArticle = page.ogType === 'article'
  const graph: object[] = [
    {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: 'Nextgen Datalabs (NutBold)',
      legalName: 'Nextgen Datalabs (NutBold)',
      alternateName: ['NutBold', 'Nextgen Datalabs'],
      url: origin,
      logo: {
        '@type': 'ImageObject',
        url: `${origin}/brand/icon.png`,
        width: 1024,
        height: 1024,
      },
      image: `${origin}/brand/og.svg`,
      description: 'Field service management for Indian trades — quotes, visits, invoices, WhatsApp, and a voice assistant.',
      areaServed: { '@type': 'Country', name: 'India' },
      knowsAbout: ['Field service management', 'GST invoices', 'Job cards', 'Technician scheduling'],
    },
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      url: origin,
      name: 'NutBold',
      alternateName: 'Nextgen Datalabs',
      inLanguage: 'en-IN',
      publisher: { '@id': `${origin}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${origin}/#app`,
      name: 'NutBold',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Android',
      softwareVersion: '1.1.0',
      url: origin,
      image: `${origin}/brand/icon.png`,
      countriesSupported: 'IN',
      applicationSubCategory: 'Field service management',
      featureList: [
        'Voice quotations',
        'WhatsApp follow-up',
        'Job cards and site visits',
        'GST tax invoices',
        'UPI and cash payment records',
      ],
      author: { '@id': `${origin}/#organization` },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
        description: '14-day free trial. No credit card required.',
        availability: 'https://schema.org/OnlineOnly',
      },
    },
    {
      '@type': isArticle ? 'Article' : 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      headline: page.title,
      description: page.description,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${origin}/#website` },
      about: { '@id': `${origin}/#app` },
      primaryImageOfPage: `${origin}/brand/og.svg`,
      ...(page.published ? { datePublished: page.published } : {}),
      ...(page.modified ? { dateModified: page.modified } : {}),
      ...(isArticle
        ? {
            author: { '@id': `${origin}/#organization` },
            publisher: { '@id': `${origin}/#organization` },
          }
        : {}),
    },
  ]
  if (page.breadcrumbs.length >= 2) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: page.breadcrumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        ...(i < page.breadcrumbs.length - 1 ? { item: abs(c.path) } : {}),
      })),
    })
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
}

function applyHead(template: string, page: SeoPage) {
  const url = abs(page.path)
  const title = escapeHtml(page.title)
  const desc = escapeHtml(page.description)
  const og = escapeHtml(page.ogTitle || page.title)
  const image = `${siteUrl()}/brand/og.svg`
  const robots = page.index ? 'index, follow, max-image-preview:large' : 'noindex, follow'
  const type = page.ogType || 'website'
  let html = template
  html = html.replace(/<html lang="[^"]*">/, '<html lang="en-IN">')
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${desc}" />`,
  )
  html = replaceAttr(html, 'link', 'rel', 'canonical', 'href', url)
  html = replaceLinkHreflang(html, 'en-IN', url)
  html = replaceLinkHreflang(html, 'x-default', url)
  html = replaceAttr(html, 'meta', 'name', 'robots', 'content', robots)
  html = replaceAttr(html, 'meta', 'name', 'googlebot', 'content', robots)
  html = replaceAttr(html, 'meta', 'property', 'og:type', 'content', type)
  html = replaceAttr(html, 'meta', 'property', 'og:url', 'content', url)
  html = replaceAttr(html, 'meta', 'property', 'og:title', 'content', og)
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${desc}" />`,
  )
  html = replaceAttr(html, 'meta', 'property', 'og:image', 'content', image)
  html = replaceAttr(html, 'meta', 'name', 'twitter:card', 'content', 'summary_large_image')
  html = replaceAttr(html, 'meta', 'name', 'twitter:title', 'content', og)
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${desc}" />`,
  )
  html = replaceAttr(html, 'meta', 'name', 'twitter:image', 'content', image)
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/, '')
  html = html.replace(
    '</head>',
    `    <link rel="sitemap" type="application/xml" href="${siteUrl()}/sitemap.xml" />\n    <script type="application/ld+json">${jsonLdFor(page)}</script>\n  </head>`,
  )
  const gsc = (process.env.VITE_GSC_VERIFICATION || '').trim()
  if (gsc && !html.includes('google-site-verification')) {
    html = html.replace(
      '</head>',
      `    <meta name="google-site-verification" content="${escapeHtml(gsc)}" />\n  </head>`,
    )
  }
  return html
}

function writeSitemap(outDir: string) {
  const urls = indexedPages
    .map((p) => {
      const loc = abs(p.path)
      const lastmod = p.modified || p.published || '2026-11-04'
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
    })
    .join('\n')
  writeFileSync(
    join(outDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<!-- NutBold sitemap v3 -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
  writeFileSync(
    join(outDir, 'robots.txt'),
    `User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

User-agent: AdsBot-Google
Allow: /

User-agent: Bingbot
Allow: /

Sitemap: ${siteUrl()}/sitemap.xml
`,
  )
}

function directoryIndex(url?: string) {
  const path = (url || '/').split('?')[0]
  if (path.includes('.') || path.endsWith('/')) return null
  const file = join(process.cwd(), 'dist', path.replace(/^\//, ''), 'index.html')
  return existsSync(file) ? `${path}/index.html` : null
}

export function seoPrerenderPlugin(): Plugin {
  return {
    name: 'nutbold-seo-prerender',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const mapped = directoryIndex(req.url)
        if (mapped) req.url = mapped
        next()
      })
    },
    transformIndexHtml(html) {
      const gsc = (process.env.VITE_GSC_VERIFICATION || '').trim()
      if (!gsc) return html
      return html.replace('</head>', `    <meta name="google-site-verification" content="${gsc}" />\n  </head>`)
    },
    closeBundle() {
      const outDir = join(process.cwd(), 'dist')
      const indexPath = join(outDir, 'index.html')
      if (!existsSync(indexPath)) return
      const template = readFileSync(indexPath, 'utf8')
      writeSitemap(outDir)

      for (const page of indexedPages) {
        const html = applyHead(template, page)
        if (page.path === '/') {
          writeFileSync(indexPath, html)
          continue
        }
        const file = join(outDir, page.path.replace(/^\//, ''), 'index.html')
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, html)
      }
    },
  }
}
