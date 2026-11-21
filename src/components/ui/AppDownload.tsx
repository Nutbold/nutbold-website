import { useEffect, useState } from 'react'
import { APK_URL, APK_VERSION, PLAY_STORE_URL } from '@/config/site'
import { track } from '@/lib/analytics'

type ApkInfo = { available: boolean; version?: string | null; sizeMb?: number | null; href?: string; fileName?: string }

let apkInfoPromise: Promise<ApkInfo> | null = null
/** Latest published APK, as recorded by the Worker when EAS finishes a release build. */
function loadApkInfo(): Promise<ApkInfo> {
  if (typeof window === 'undefined') return Promise.resolve({ available: false })
  apkInfoPromise ??= fetch('/download/android.json', { headers: { accept: 'application/json' } })
    .then((r) => (r.ok && (r.headers.get('content-type') || '').includes('json') ? r.json() : { available: false }))
    .catch(() => ({ available: false }))
  return apkInfoPromise
}

function useApkInfo(): ApkInfo {
  const fallback: ApkInfo = APK_URL ? { available: true, version: APK_VERSION || null, href: APK_URL } : { available: false }
  const [info, setInfo] = useState<ApkInfo>(fallback)
  useEffect(() => {
    let live = true
    loadApkInfo().then((i) => {
      if (live && i.available) setInfo(i)
    })
    return () => {
      live = false
    }
  }, [])
  return info
}

function PlayLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden>
      <path d="M3.6 1.8 13.3 12 3.6 22.2c-.3-.2-.5-.6-.5-1.1V2.9c0-.5.2-.9.5-1.1Z" fill="#00B8F5" />
      <path d="M3.6 1.8 16.6 8.6 13.3 12Z" fill="#00D36A" />
      <path d="M16.6 8.6 20.3 10.6c1.1.6 1.1 2.2 0 2.8L16.6 15.4 13.3 12Z" fill="#FFC300" />
      <path d="M13.3 12 16.6 15.4 3.6 22.2Z" fill="#F43249" />
    </svg>
  )
}

function AndroidLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="currentColor" aria-hidden>
      <path d="M17.5 9.2 19 6.6a.4.4 0 0 0-.7-.4l-1.5 2.6A9.3 9.3 0 0 0 12 7.7c-1.7 0-3.3.4-4.8 1.1L5.7 6.2a.4.4 0 1 0-.7.4l1.5 2.6A8.5 8.5 0 0 0 2 16h20a8.5 8.5 0 0 0-4.5-6.8ZM7.5 13.3a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm9 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
    </svg>
  )
}

/** "Get it on Google Play" badge. Until the listing is live it looks the same but does not navigate. */
export function GooglePlayBadge({ location, tone = 'dark' }: { location: string; tone?: 'dark' | 'light' }) {
  const live = Boolean(PLAY_STORE_URL)
  const cls = `inline-flex h-[52px] items-center gap-2.5 rounded-[12px] px-4 text-left transition ${
    tone === 'dark' ? 'bg-black text-white ring-1 ring-white/20 hover:bg-zinc-900' : 'bg-white text-black ring-1 ring-black/15 hover:bg-zinc-50'
  }`
  const inner = (
    <>
      <PlayLogo />
      <span className="leading-none">
        <span className="block text-[10px] font-medium uppercase tracking-[0.08em] opacity-80">{live ? 'Get it on' : 'Coming soon on'}</span>
        <span className="mt-1 block text-[19px] font-semibold tracking-tight">Google Play</span>
      </span>
    </>
  )
  if (!live) {
    return (
      <span className={`${cls} cursor-default`} title="Coming soon on Google Play" aria-label="Google Play (coming soon)">
        {inner}
      </span>
    )
  }
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener"
      className={cls}
      aria-label="Get it on Google Play"
      onClick={() => track('app_download_click', { store: 'google_play', location })}
    >
      {inner}
    </a>
  )
}

/** Direct APK download for Android phones (install from your browser). */
export function ApkButton({ location, tone = 'dark' }: { location: string; tone?: 'dark' | 'light' }) {
  const info = useApkInfo()
  const live = info.available && Boolean(info.href)
  const meta = [info.version ? `v${info.version}` : '', info.sizeMb ? `${info.sizeMb} MB` : ''].filter(Boolean).join(' · ')
  const cls = `inline-flex h-[52px] items-center gap-2.5 rounded-[12px] px-4 text-left transition ${
    tone === 'dark'
      ? 'bg-[#3DDC84] text-[#062814] hover:bg-[#35c977]'
      : 'bg-[#0b3d1f] text-white hover:bg-[#0e4b26]'
  } ${live ? '' : 'cursor-default opacity-70'}`
  const inner = (
    <>
      <AndroidLogo />
      <span className="leading-none">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.08em] opacity-80">
          {live ? `Android APK${meta ? ` · ${meta}` : ''}` : 'Android APK'}
        </span>
        <span className="mt-1 block text-[17px] font-bold tracking-tight">{live ? 'Download APK' : 'APK coming soon'}</span>
      </span>
    </>
  )
  if (!live) {
    return (
      <span className={cls} aria-disabled="true" title="The direct download will be available soon">
        {inner}
      </span>
    )
  }
  return (
    <a
      href={info.href}
      download={info.fileName || (info.version ? `NutBold_v${info.version}.apk` : 'NutBold.apk')}
      className={cls}
      aria-label="Download the NutBold Android APK"
      onClick={() => track('app_download_click', { store: 'apk', location })}
    >
      {inner}
    </a>
  )
}

export function AppDownloadButtons({ location, tone = 'dark', className = '' }: { location: string; tone?: 'dark' | 'light'; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <GooglePlayBadge location={location} tone={tone} />
      <ApkButton location={location} tone={tone} />
    </div>
  )
}
