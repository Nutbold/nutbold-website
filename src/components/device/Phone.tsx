import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { CalendarDays, Home, User, Users, Wrench, Zap } from 'lucide-react'

export function DeviceStage({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={`mx-auto w-[min(100%,248px)] ${className}`}>{children}</div>
}

/** Phone mockups are designed on a fixed 300×649 screen and scaled to fit, so they never reflow. */
const DESIGN_W = 300
const DESIGN_H = 649
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function Phone({
  children,
  className = '',
  dark = false,
}: {
  children: ReactNode
  className?: string
  dark?: boolean
}) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(248 / DESIGN_W)
  useIsoLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const update = () => setScale(el.clientWidth / DESIGN_W || 1)
    update()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div
      ref={box}
      className={`relative mx-auto w-full ${className}`}
      style={{ aspectRatio: `${DESIGN_W} / ${DESIGN_H}` }}
      role="img"
      aria-label="NutBold Android app screen"
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: DESIGN_W, height: DESIGN_H, transform: `scale(${scale})` }}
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
    <div className="absolute inset-x-0 bottom-0 z-20">
      <span className="absolute right-4 bottom-[58px] grid h-12 w-12 place-items-center rounded-full bg-[#FE5E20] text-white shadow-[0_10px_24px_rgba(254,94,32,0.5)]">
        <Zap className="h-5 w-5" fill="currentColor" strokeWidth={0} />
      </span>
      <nav
        className="mx-2.5 mb-2.5 flex items-center justify-between rounded-[28px] bg-white px-1 py-2 shadow-[0_-10px_40px_rgba(15,23,42,0.12)]"
        aria-hidden
      >
        {tabs.map(({ id, Icon }) => {
          const on = id === active
          return (
            <span
              key={id}
              className={`flex w-[20%] flex-col items-center gap-0.5 text-[8px] font-semibold ${
                on ? 'text-[#FE5E20]' : 'text-slate-400'
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={on ? 2.4 : 1.8} />
              {id}
            </span>
          )
        })}
      </nav>
    </div>
  )
}
