export interface Env {
  ASSETS: Fetcher
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    if (url.hostname === 'www.nutbold.com') {
      url.hostname = 'nutbold.com'
      return Response.redirect(url.toString(), 301)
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
