import { handleDownload, handleInfo, handleWebhook, type ApkEnv } from './apkRelease'

export interface Env extends ApkEnv {
  ASSETS: Fetcher
}

const APK_PATHS = new Set(['/download/NutBold.apk', '/download/android', '/download/android.apk', '/apk'])

export default {
  async fetch(request: Request, env: Env, ctx?: ExecutionContext): Promise<Response> {
    const url = new URL(request.url)
    if (url.hostname === 'www.nutbold.com') {
      url.hostname = 'nutbold.com'
      return Response.redirect(url.toString(), 301)
    }

    // Android releases: EAS calls the webhook; the site button reads android.json.
    if (url.pathname === '/api/eas-build-webhook') {
      if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 })
      return handleWebhook(request, env, (p) => ctx?.waitUntil(p))
    }
    if (url.pathname === '/index.html') {
      url.pathname = '/'
      return Response.redirect(url.toString(), 301)
    }
    if (url.pathname === '/download/android.json') return handleInfo(env)
    if (APK_PATHS.has(url.pathname)) return handleDownload(request, env)

    const asset = await env.ASSETS.fetch(request)
    if (url.pathname === '/sitemap.xml' || url.pathname === '/robots.txt') {
      const headers = new Headers(asset.headers)
      headers.set('Cache-Control', 'public, max-age=3600')
      return new Response(asset.body, { status: asset.status, headers })
    }
    return asset
  },
}
