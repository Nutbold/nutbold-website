import { createContext, lazy, Suspense, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

export type AuthMode = 'login' | 'signup'

const AuthPopup = lazy(() => import('./AuthPopup'))

type Ctx = { openAuth: (mode: AuthMode) => void }
const AuthPopupContext = createContext<Ctx>({ openAuth: () => {} })

/** Holds the Log in / Start free trial popup. The popup code (and Supabase) load on first open. */
export function AuthPopupProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<AuthMode | null>(null)
  const openAuth = useCallback((m: AuthMode) => setMode(m), [])
  const value = useMemo(() => ({ openAuth }), [openAuth])
  return (
    <AuthPopupContext.Provider value={value}>
      {children}
      {mode ? (
        <Suspense fallback={null}>
          <AuthPopup mode={mode} onMode={setMode} onClose={() => setMode(null)} />
        </Suspense>
      ) : null}
    </AuthPopupContext.Provider>
  )
}

export function useAuthPopup() {
  return useContext(AuthPopupContext)
}
