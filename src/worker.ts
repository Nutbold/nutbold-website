export interface Env {
  ASSETS: Fetcher
  /**
   * Current Android APK (e.g. an EAS build artifact or R2 URL). A Worker secret, so it
   * survives deploys: `npx wrangler secret put APK_DOWNLOAD_URL`.
   */
  APK_DOWNLOAD_URL?: string
}

const APK_PATHS = new Set(['/download/android', '/download/android.apk', '/apk'])

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    if (url.hostname === 'www.nutbold.com') {
      url.hostname = 'nutbold.com'
      return Response.redirect(url.toString(), 301)
    }
    // Stable download link for the website button, QR codes and WhatsApp shares.
    if (APK_PATHS.has(url.pathname)) {
      const target = (env.APK_DOWNLOAD_URL || '').trim()
      const to = /^https:\/\//i.test(target) ? target : new URL('/#get-the-app', url).toString()
      return new Response(null, { status: 302, headers: { Location: to, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } })
    }
    const asset = await env.ASSETS.fetch(request)
    if (url.pathname === '/sitemap.xml' || url.pathname === '/robots.txt') {
      const headers = new Headers(asset.headers)
      headers.set('Cache-Control', 'no-store, must-revalidate')
      return new Response(asset.body, { status: asset.status, headers })
    }
    return asset
  },
}
