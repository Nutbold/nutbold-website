/**
 * Automatic Android APK publishing.
 *
 * EAS Build → webhook (POST /api/eas-build-webhook, signed with EAS_WEBHOOK_SECRET)
 *   → we keep the newest finished Android APK from the release profile in KV
 *   → optionally copy it into R2 so it never expires
 *   → /download/NutBold.apk serves it and /download/android.json tells the site button.
 */

export interface KVLike {
  get(key: string): Promise<string | null>
  put(key: string, value: string): Promise<void>
}

export interface R2Like {
  head(key: string): Promise<{ size: number } | null>
  get(key: string): Promise<{ body: ReadableStream; size: number } | null>
  put(key: string, value: ReadableStream | ArrayBuffer, opts?: { httpMetadata?: { contentType?: string } }): Promise<unknown>
}

export interface ApkEnv {
  /** KV namespace holding the latest release record. */
  APK_KV?: KVLike
  /** Optional R2 bucket: when bound, APKs are copied here and served from nutbold.com. */
  APK_BUCKET?: R2Like
  /** Shared secret configured on the EAS webhook (`eas webhook:create --secret`). */
  EAS_WEBHOOK_SECRET?: string
  /** Comma-separated EAS build profiles that count as public releases. Default: "apk". */
  APK_PROFILES?: string
  /** Manual override / fallback URL (Worker secret). */
  APK_DOWNLOAD_URL?: string
}

export type ApkRelease = {
  version: string
  buildNumber: string
  buildId: string
  /** EAS artifact URL (expires). */
  url: string
  expiresAt: string | null
  publishedAt: string
  /** Set once the APK is copied into R2. */
  r2Key?: string
  size?: number
}

export const LATEST_KEY = 'android:latest'
export const APK_FILENAME = 'NutBold.apk'

/** File name people get on their phone, e.g. NutBold_v1.2.5.apk. */
export function apkFileName(version?: string | null) {
  const v = String(version || '').replace(/[^0-9A-Za-z.-]/g, '')
  return v ? `NutBold_v${v}.apk` : APK_FILENAME
}
const APK_TYPE = 'application/vnd.android.package-archive'

const hex = (buf: ArrayBuffer) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')

/** Constant-time string compare. */
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

/** EAS signs the raw body: header `expo-signature: sha1=<hex HMAC-SHA1(secret, body)>`. */
export async function verifyExpoSignature(secret: string, rawBody: string, header: string | null) {
  if (!secret || !header) return false
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-1' }, false, ['sign'])
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(rawBody))
  return safeEqual(`sha1=${hex(sig)}`, header.trim())
}

/** Pick the release out of an EAS build webhook payload, or null if it is not a public Android APK. */
export function releaseFromPayload(payload: any, profiles: string[]): ApkRelease | null {
  const url = String(payload?.artifacts?.buildUrl || '')
  const profile = String(payload?.metadata?.buildProfile || '')
  if (payload?.platform !== 'android' || payload?.status !== 'finished') return null
  if (!/^https:\/\/.+\.apk(\?|$)/i.test(url)) return null
  if (!profiles.includes(profile)) return null
  return {
    version: String(payload?.metadata?.appVersion || ''),
    buildNumber: String(payload?.metadata?.appBuildVersion || ''),
    buildId: String(payload?.id || ''),
    url,
    expiresAt: payload?.expirationDate ? String(payload.expirationDate) : null,
    publishedAt: String(payload?.completedAt || new Date().toISOString()),
  }
}

export async function readLatest(env: ApkEnv): Promise<ApkRelease | null> {
  if (!env.APK_KV) return null
  try {
    const raw = await env.APK_KV.get(LATEST_KEY)
    return raw ? (JSON.parse(raw) as ApkRelease) : null
  } catch {
    return null
  }
}

function usable(rel: ApkRelease | null, now = Date.now()): rel is ApkRelease {
  if (!rel) return false
  if (rel.r2Key) return true
  return !rel.expiresAt || Date.parse(rel.expiresAt) > now
}

/** Copy the APK into R2 (idempotent per build) and record the key. */
export async function copyToR2(env: ApkEnv, rel: ApkRelease) {
  if (!env.APK_BUCKET || !env.APK_KV) return
  const key = `android/NutBold-${rel.version || 'build'}-${rel.buildId || Date.now()}.apk`
  const existing = await env.APK_BUCKET.head(key)
  if (!existing) {
    const res = await fetch(rel.url)
    if (!res.ok || !res.body) throw new Error(`download ${res.status}`)
    await env.APK_BUCKET.put(key, res.body, { httpMetadata: { contentType: APK_TYPE } })
  }
  const head = await env.APK_BUCKET.head(key)
  // Only record it if this build is still the newest one.
  const latest = await readLatest(env)
  if (latest && latest.buildId === rel.buildId) {
    await env.APK_KV.put(LATEST_KEY, JSON.stringify({ ...latest, r2Key: key, size: head?.size }))
  }
}

const json = (body: unknown, status = 200, cache = 'public, max-age=60') =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': cache } })

export async function handleWebhook(request: Request, env: ApkEnv, waitUntil: (p: Promise<unknown>) => void) {
  const raw = await request.text()
  if (!(await verifyExpoSignature(env.EAS_WEBHOOK_SECRET || '', raw, request.headers.get('expo-signature')))) {
    return json({ ok: false, error: 'bad signature' }, 401, 'no-store')
  }
  let payload: any
  try {
    payload = JSON.parse(raw)
  } catch {
    return json({ ok: false, error: 'bad json' }, 400, 'no-store')
  }
  const profiles = (env.APK_PROFILES || 'apk').split(',').map((s) => s.trim()).filter(Boolean)
  const rel = releaseFromPayload(payload, profiles)
  if (!rel) return json({ ok: true, ignored: true }, 200, 'no-store')
  if (!env.APK_KV) return json({ ok: false, error: 'APK_KV not bound' }, 500, 'no-store')
  await env.APK_KV.put(LATEST_KEY, JSON.stringify(rel))
  if (env.APK_BUCKET) waitUntil(copyToR2(env, rel).catch(() => {}))
  return json({ ok: true, version: rel.version, buildId: rel.buildId }, 200, 'no-store')
}

/** Small public summary for the website button. */
export async function handleInfo(env: ApkEnv) {
  const rel = await readLatest(env)
  if (usable(rel)) {
    return json({
      available: true,
      version: rel.version,
      buildNumber: rel.buildNumber,
      publishedAt: rel.publishedAt,
      sizeMb: rel.size ? Math.round((rel.size / 1048576) * 10) / 10 : null,
      href: `/download/${APK_FILENAME}`,
      fileName: apkFileName(rel.version),
    })
  }
  if (/^https:\/\//i.test((env.APK_DOWNLOAD_URL || '').trim())) {
    return json({ available: true, version: null, href: `/download/${APK_FILENAME}` })
  }
  return json({ available: false })
}

export async function handleDownload(request: Request, env: ApkEnv) {
  const url = new URL(request.url)
  const rel = await readLatest(env)
  const noStore = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' }
  const fileHeaders = (name: string) => ({
    ...noStore,
    'Content-Type': APK_TYPE,
    'Content-Disposition': `attachment; filename="${name}"`,
  })

  if (rel?.r2Key && env.APK_BUCKET) {
    const obj = await env.APK_BUCKET.get(rel.r2Key)
    if (obj) {
      return new Response(obj.body, { headers: { ...fileHeaders(apkFileName(rel.version)), 'Content-Length': String(obj.size) } })
    }
  }

  // Stream Expo's copy through nutbold.com so the phone saves NutBold_v<version>.apk,
  // not Expo's "application-<build id>.apk".
  if (usable(rel)) {
    if (request.method === 'HEAD') {
      // Expo's artifact host does not answer HEAD; ask for one byte to learn the size.
      const probe = await fetch(rel.url, { redirect: 'follow', headers: { range: 'bytes=0-0' } })
      const total = /\/(\d+)$/.exec(probe.headers.get('content-range') || '')?.[1]
      probe.body?.cancel()
      if (probe.ok && total) {
        return new Response(null, {
          headers: { ...fileHeaders(apkFileName(rel.version)), 'Content-Length': total, 'Accept-Ranges': 'bytes' },
        })
      }
    }
    const range = request.headers.get('range')
    const upstream = await fetch(rel.url, { redirect: 'follow', headers: range ? { range } : undefined })
    if (upstream.ok && upstream.body) {
      const headers: Record<string, string> = fileHeaders(apkFileName(rel.version))
      for (const h of ['content-length', 'content-range', 'accept-ranges', 'last-modified', 'etag']) {
        const v = upstream.headers.get(h)
        if (v) headers[h] = v
      }
      return new Response(request.method === 'HEAD' ? null : upstream.body, { status: upstream.status, headers })
    }
    // Expo hiccup: fall back to sending people straight to Expo's file.
    return new Response(null, { status: 302, headers: { ...noStore, Location: rel.url } })
  }

  const manual = (env.APK_DOWNLOAD_URL || '').trim()
  const to = /^https:\/\//i.test(manual) ? manual : new URL('/#get-the-app', url).toString()
  return new Response(null, { status: 302, headers: { ...noStore, Location: to } })
}
