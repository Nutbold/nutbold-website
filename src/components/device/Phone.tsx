import type { ReactNode } from 'react'
import { CalendarDays, Home, User, Users, Wrench, Zap } from 'lucide-react'

export function DeviceStage({
  children,
  caption,
  tone = 'sand',
  className = '',
}: {
  children: ReactNode
  caption?: string
  tone?: 'sand' | 'ink' | 'white'
  className?: string
}) {
  const surface =
    tone === 'ink'
      ? 'bg-[#171310] ring-1 ring-white/10'
      : tone === 'white'
        ? 'bg-white ring-1 ring-line'
        : 'bg-[linear-gradient(180deg,#fff1ea_0%,#ffffff_70%)] ring-1 ring-line'
  return (
    <figure className={`relative mx-auto w-full max-w-[400px] ${className}`}>
      <div className={`relative overflow-hidden rounded-[32px] px-6 pb-7 pt-8 sm:px-8 ${surface}`}>
        <div
          className={`pointer-events-none absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full blur-3xl ${
            tone === 'ink' ? 'bg-brand/25' : 'bg-brand/20'
          }`}
        />
        <div className="relative mx-auto w-[min(100%,280px)]">{children}</div>
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center text-[11px] leading-4 text-muted">{caption}</figcaption>
      ) : null}
    </figure>
  )
}

export function Phone({
  children,
  className = '',
  dark = false,
}: {
  children: ReactNode
  className?: string
  dark?: boolean
}) {
  return (
    <div
      className={`relative mx-auto aspect-[390/844] w-full max-w-[300px] ${className}`}
      role="img"
      aria-label="NutBold Android app screen"
    >
      <div
        className={`absolute inset-0 overflow-hidden rounded-[34px] border-[8px] shadow-[var(--shadow-phone)] ${
          dark ? 'border-zinc-800 bg-black' : 'border-[#22262e] bg-[#f6f7fb]'
        }`}
      >
        <div className="pointer-events-none absolute left-1/2 top-[7px] z-30 h-[9px] w-[9px] -translate-x-1/2 rounded-full bg-black ring-[3px] ring-[#2a2f38]" />
        <div className="h-full overflow-hidden">{children}</div>
      </div>
    </div>
  )
}

export function StatusBar({ light = false }: { light?: boolean }) {
  return (
    <div
      className={`flex items-center justify-between px-5 pt-4 pb-0.5 text-[10px] font-semibold ${
        light ? 'text-white/90' : 'text-slate-700'
      }`}
    >
      <span>9:41</span>
      <span className="tracking-wide">4G</span>
    </div>
  )
}

const tabs = [
  { id: 'Home', Icon: Home },
  { id: 'Clients', Icon: Users },
  { id: 'Schedule', Icon: CalendarDays },
  { id: 'Jobs', Icon: Wrench },
  { id: 'Profile', Icon: User },
] as const

export function TabBar({ active = 'Home' }: { active?: (typeof tabs)[number]['id'] }) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-20 px-2.5 pb-2.5">
      <div className="relative">
        <nav
          className="flex items-center justify-between rounded-[28px] bg-white px-1 py-2 shadow-[0_-10px_40px_rgba(15,23,42,0.12)]"
          aria-hidden
        >
          {tabs.map(({ id, Icon }) => {
            const on = id === active
            return (
              <span
                key={id}
                className={`flex w-[18%] flex-col items-center gap-0.5 text-[8px] font-semibold ${
                  on ? 'text-[#FE5E20]' : 'text-slate-400'
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={on ? 2.4 : 1.8} />
                {id}
              </span>
            )
          })}
        </nav>
        <span className="absolute -top-5 right-2 grid h-12 w-12 place-items-center rounded-full bg-[#FE5E20] text-white shadow-[0_10px_24px_rgba(254,94,32,0.45)]">
          <Zap className="h-5 w-5" fill="currentColor" strokeWidth={0} />
        </span>
      </div>
    </div>
  )
}
