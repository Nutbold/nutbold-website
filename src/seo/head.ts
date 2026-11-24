import { absoluteUrl, site } from '@/config/site'
import { indexedPages, type SeoPage } from '@/seo/catalog'
import { graphFor } from '@/seo/schema'

export const OG_IMAGE = '/brand/og.png'
export const OG_IMAGE_ALT = 'NutBold — field service software for Indian trades'

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

/** `<\/script>` can never appear inside the JSON-LD block. */
function safeJson(value: unknown) {
  return JSON.stringify(value).replaceAll('<', '\\u003c')
}

function setTag(html: string, re: RegExp, next: string) {
  return re.test(html) ? html.replace(re, next) : html.replace('</head>', `    ${next}\n  </head>`)
}

function meta(html: string, attr: 'name' | 'property', key: string, value: string) {
  const re = new RegExp(`<meta\\s+${attr}="${key.replace(':', '\\:')}"\\s+content="[\\s\\S]*?"\\s*/?>`, 'i')
  return setTag(html, re, `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`)
}

function link(html: string, rel: string, href: string, hreflang?: string) {
  const re = hreflang
    ? new RegExp(`<link\\s+rel="${rel}"\\s+href="[^"]*"\\s+hreflang="${hreflang}"\\s*/?>`, 'i')
    : new RegExp(`<link\\s+rel="${rel}"\\s+href="[^"]*"\\s*/?>`, 'i')
  const next = hreflang
    ? `<link rel="${rel}" href="${href}" hreflang="${hreflang}" />`
    : `<link rel="${rel}" href="${href}" />`
  return setTag(html, re, next)
}

/** Rewrites the built index.html head for one route and drops in its prerendered body. */
export function documentFor(template: string, page: SeoPage, body: string) {
  const url = absoluteUrl(page.path)
  const og = page.ogTitle || page.title
  const image = absoluteUrl(OG_IMAGE)
  const robots = page.index ? 'index, follow, max-image-preview:large, max-snippet:-1' : 'noindex, nofollow'
  let html = template
  html = html.replace(/<html lang="[^"]*">/, '<html lang="en-IN">')
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`)
  html = meta(html, 'name', 'description', page.description)
  html = meta(html, 'name', 'robots', robots)
  if (page.index) {
    html = link(html, 'canonical', url)
    html = link(html, 'alternate', url, 'en-IN')
    html = link(html, 'alternate', url, 'x-default')
  } else {
    html = html.replace(/\s*<link\s+rel="(canonical|alternate)"[^>]*>/g, '')
  }
  html = meta(html, 'property', 'og:type', page.ogType || 'website')
  html = meta(html, 'property', 'og:url', url)
  html = meta(html, 'property', 'og:title', og)
  html = meta(html, 'property', 'og:description', page.description)
  html = meta(html, 'property', 'og:image', image)
  html = meta(html, 'property', 'og:image:alt', OG_IMAGE_ALT)
  html = meta(html, 'name', 'twitter:title', og)
  html = meta(html, 'name', 'twitter:description', page.description)
  html = meta(html, 'name', 'twitter:image', image)
  if (page.ogType === 'article') {
    if (page.published) html = meta(html, 'property', 'article:published_time', page.published)
    if (page.modified) html = meta(html, 'property', 'article:modified_time', page.modified)
  }
  html = html.replace(/\s*<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g, '')
  html = html.replace(
    '</head>',
    `    <script id="nutbold-jsonld" type="application/ld+json">${safeJson(graphFor(page))}</script>\n  </head>`,
  )
  if (page.path === '/') {
    // The hero illustration is the home page's largest image; fetch it with the CSS.
    html = html.replace(
      '</head>',
      '    <link rel="preload" as="image" href="/brand/hero-technician.webp" type="image/webp" fetchpriority="high" />\n  </head>',
    )
  }
  return html.replace('<div id="root"></div>', `<div id="root">${body}</div>`)
}

export function sitemapXml() {
  const urls = indexedPages
    .map((p) => `  <url>\n    <loc>${absoluteUrl(p.path)}</loc>\n    <lastmod>${p.modified || p.published}</lastmod>\n  </url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

export function robotsTxt() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`
}

/** https://llmstxt.org — a plain map of the site for AI assistants and answer engines. */
export function llmsTxt() {
  const section = (title: string, match: (p: SeoPage) => boolean) =>
    `## ${title}\n\n` +
    indexedPages
      .filter(match)
      .map((p) => `- [${p.title}](${absoluteUrl(p.path)}): ${p.description}`)
      .join('\n')
  return [
    `# ${site.name}`,
    '',
    `> ${site.oneLiner} Built for Indian service businesses: electricians, plumbers, AC and HVAC, solar, CCTV, pest control, RO and appliance repair. 14-day free trial, no credit card, at ${site.appUrl}.`,
    '',
    'Key facts:',
    '- Makes GST quotations and GST tax invoices (GSTIN, PAN, HSN/SAC, CGST/SGST or IGST, amount in words) as PDFs.',
    '- Job cards, technician scheduling, site visits with photos and customer signature, recurring AMC visits.',
    '- Opens WhatsApp with the quote message; the PDF is shared from the phone.',
    '- Records UPI, cash and bank payments. It does not collect or settle money and is not a payment gateway.',
    '- Does not file GSTR or ITR, generate IRN or e-invoices. Voice assistant drafts are processed off-device by AI.',
    `- Web app at ${site.appUrl}; Android app for the field. Operated by ${site.operator}.`,
    '',
    section('Product', (p) => p.cluster === 'product' || p.path === '/' || p.path === '/industries'),
    '',
    section('Trades', (p) => p.path.startsWith('/for/')),
    '',
    section('Guides', (p) => p.path.startsWith('/guides')),
    '',
    section('Company and legal', (p) => p.cluster === 'trust'),
    '',
  ].join('\n')
}
