// Pings IndexNow (Bing, Yandex, Seznam, Naver...) with every URL in the live sitemap.
// Run after a deploy: npm run indexnow
const KEY = 'b7e2c91a4d6f40c8a1e93f0c5d8a12b4'
const HOST = 'nutbold.com'
const ORIGIN = `https://${HOST}`

const sitemap = await (await fetch(`${ORIGIN}/sitemap.xml`)).text()
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
if (!urlList.length) throw new Error('No URLs found in the live sitemap')

const body = JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList })

// api.indexnow.org shares submissions with every participating engine.
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body,
})
console.log(`IndexNow ${res.status} for ${urlList.length} URLs`, (await res.text()).slice(0, 200))
