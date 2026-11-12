export function HeroCollage() {
  return (
    <div className="relative mx-auto w-full max-w-[400px]">
      <img
        src="/brand/hero-technician.jpg"
        alt="Illustrated NutBold field technician with a tool bag"
        className="relative z-10 mx-auto h-auto w-full max-w-[360px] object-contain mix-blend-multiply"
      />
      <div className="pointer-events-none absolute left-0 top-[18%] z-20 hidden w-[158px] rounded-2xl bg-white p-3 shadow-[0_16px_40px_-24px_rgba(26,17,14,0.5)] sm:block">
        <p className="text-[10px] font-semibold text-brand">Quote QT-0042</p>
        <p className="mt-0.5 text-[13px] font-bold leading-snug">AC split install</p>
        <p className="text-[11px] text-muted">₹21,122 incl. GST</p>
      </div>
      <div className="pointer-events-none absolute right-0 top-[8%] z-20 hidden w-[158px] rounded-2xl bg-white p-3 shadow-[0_16px_40px_-24px_rgba(26,17,14,0.5)] sm:block">
        <p className="text-[10px] font-semibold text-muted">JOB-118</p>
        <p className="mt-0.5 text-[13px] font-bold leading-snug">Ravi · 10:30</p>
        <p className="text-[11px] text-brand">Scheduled</p>
      </div>
      <div className="pointer-events-none absolute bottom-[12%] right-0 z-20 hidden w-[170px] rounded-2xl bg-ink p-3 text-white shadow-[0_16px_40px_-24px_rgba(26,17,14,0.5)] sm:block">
        <p className="text-[10px] uppercase tracking-[0.12em] text-white/50">Tax invoice</p>
        <p className="mt-0.5 text-[14px] font-bold">INV/26-27/0042</p>
        <p className="text-[11px] text-white/70">₹14,750 · UPI recorded</p>
      </div>
    </div>
  )
}
