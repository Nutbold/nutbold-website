import { existsSync } from 'node:fs'
import { join } from 'node:path'
import type { Plugin } from 'vite'

// HTML, sitemap.xml, robots.txt and llms.txt are written after the build by
// scripts/prerender.mjs from src/entry-server.tsx. This plugin only adds the Search Console
// tag and lets `vite preview` serve /features from dist/features/index.html.

function directoryIndex(url?: string) {
  const path = (url || '/').split('?')[0]
  if (path.includes('.') || path.endsWith('/')) return null
  const file = join(process.cwd(), 'dist', path.replace(/^\//, ''), 'index.html')
  return existsSync(file) ? `${path}/index.html` : null
}

function escapeAttr(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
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
      return html.replace(
        '</head>',
        `    <meta name="google-site-verification" content="${escapeAttr(gsc)}" />\n  </head>`,
      )
    },
  }
}
