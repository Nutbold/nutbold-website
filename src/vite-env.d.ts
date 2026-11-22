/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string
  readonly VITE_SITE_URL: string
  readonly VITE_APP_URL: string
  readonly VITE_PLAY_STORE_URL: string
  readonly VITE_APK_URL: string
  readonly VITE_APK_VERSION: string
  readonly VITE_CONTACT_EMAIL: string
  readonly VITE_FORMSPREE_ID: string
  readonly VITE_GA4_MEASUREMENT_ID: string
  readonly VITE_GSC_VERIFICATION: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
