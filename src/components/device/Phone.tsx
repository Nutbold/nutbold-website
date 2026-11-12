import type { ReactNode } from 'react'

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
      className={`relative mx-auto aspect-[390/844] w-[min(100%,320px)] ${className}`}
      role="img"
      aria-label="NutBold Android app screen"
    >
      <div
        className={`absolute inset-0 overflow-hidden rounded-[42px] border-[10px] shadow-[var(--shadow-phone)] ${
          dark ? 'border-zinc-800 bg-black' : 'border-[#1c2430] bg-[#f4f6fb]'
        }`}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-7 phone-shine" />
        <div className="pointer-events-none absolute left-1/2 top-2 z-30 h-[22px] w-[92px] -translate-x-1/2 rounded-full bg-black/80" />
        <div className="h-full overflow-hidden">{children}</div>
      </div>
    </div>
  )
}

export function StatusBar({ light = false }: { light?: boolean }) {
  return (
    <div
      className={`flex items-center justify-between px-6 pt-8 pb-1 text-[10px] font-semibold ${
        light ? 'text-white/90' : 'text-slate-700'
      }`}
    >
      <span>9:41</span>
      <span className="tracking-wide">LTE</span>
    </div>
  )
}

export function TabBar({ active = 'Home' }: { active?: string }) {
  const tabs = ['Home', 'Clients', 'Schedule', 'Jobs', 'Profile']
  return (
    <div className="absolute inset-x-0 bottom-0 flex justify-between border-t border-[#e8ecf4] bg-white/95 px-3 pb-3 pt-2 text-[9px] font-semibold text-slate-400">
      {tabs.map((t) => (
        <span key={t} className={`flex-1 text-center ${t === active ? 'text-[#FE5E20]' : ''}`}>
          {t}
        </span>
      ))}
    </div>
  )
}
