/**
 * Build-time prerender entry. `vite build --ssr src/entry-server.tsx` bundles this for Node;
 * scripts/prerender.mjs then writes real HTML for every route so crawlers, link previews and
 * AI assistants read the content without running JavaScript.
 */
import { routes } from '@/routes'
import { indexedPages, type SeoPage } from '@/seo/catalog'
import { documentFor, llmsTxt, robotsTxt, sitemapXml } from '@/seo/head'
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'

const handler = createStaticHandler(routes)

async function renderBody(path: string) {
  const context = await handler.query(new Request(`https://prerender.local${path}`))
  if (context instanceof Response) throw new Error(`Route ${path} returned a redirect`)
  const router = createStaticRouter(handler.dataRoutes, context)
  return renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  )
}

const notFoundPage: SeoPage = {
  path: '/404',
  title: 'Page not found — NutBold',
  description: 'This NutBold page does not exist.',
  breadcrumbs: [{ name: 'Home', path: '/' }],
  primaryKeyword: '',
  secondaryKeywords: [],
  intent: 'navigational',
  cluster: 'other',
  index: false,
  modified: '2026-11-21',
}

/** Every file to write into dist, keyed by its path inside dist. */
export async function prerender(template: string) {
  const files: Record<string, string> = {}
  for (const page of indexedPages) {
    const file = page.path === '/' ? 'index.html' : `${page.path.slice(1)}/index.html`
    files[file] = documentFor(template, page, await renderBody(page.path))
  }
  files['404.html'] = documentFor(template, notFoundPage, await renderBody('/this-page-does-not-exist'))
  files['sitemap.xml'] = sitemapXml()
  files['robots.txt'] = robotsTxt()
  files['llms.txt'] = llmsTxt()
  return files
}
