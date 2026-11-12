const KEY = 'b7e2c91a4d6f40c8a1e93f0c5d8a12b4'
const HOST = 'nutbold.com'
const ORIGIN = 'https://nutbold.com'

const paths = [
  '/',
  '/features',
  '/pricing',
  '/contact',
  '/guides',
  '/guides/field-service-software-india',
  '/guides/gst-invoice-for-electricians',
  '/guides/whatsapp-quotations-for-service-shops',
  '/guides/job-cards-and-site-visits',
  '/guides/record-upi-without-collecting-it',
  '/for/electricians',
  '/for/plumbers',
  '/for/ac-technicians',
  '/privacy',
  '/terms',
  '/delete-account',
]

const urlList = paths.map((p) => (p === '/' ? `${ORIGIN}/` : `${ORIGIN}${p}`))

const body = JSON.stringify({
  host: HOST,
  key: KEY,
  keyLocation: `${ORIGIN}/${KEY}.txt`,
  urlList,
})

const endpoints = [
  'https://api.indexnow.org/indexnow',
  'https://www.bing.com/indexnow',
  'https://yandex.com/indexnow',
]

for (const endpoint of endpoints) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body,
  })
  const text = await res.text()
  console.log(endpoint, res.status, text.slice(0, 200))
}
