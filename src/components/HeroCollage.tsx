export function HeroCollage() {
  return (
    <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
      <img
        src="/brand/hero-technician.webp"
        width={720}
        height={960}
        fetchPriority="high"
        decoding="async"
        alt="Illustrated NutBold field technician with a tool bag"
        className="relative z-10 mx-auto h-auto w-full max-w-[420px] object-contain mix-blend-multiply lg:max-w-[460px]"
      />
      <div className="pointer-events-none absolute left-0 top-[16%] z-20 w-[148px] rounded-2xl bg-white p-3 shadow-[0_16px_40px_-20px_rgba(26,17,14,0.55)] sm:w-[168px]">
        <p className="text-[10px] font-semibold text-brand">Quote QT-0042</p>
        <p className="mt-0.5 text-[13px] font-bold leading-snug">AC split install</p>
        <p className="text-[11px] text-muted">Verma Properties · ₹21,122</p>
      </div>
      <div className="pointer-events-none absolute right-0 top-[6%] z-20 w-[148px] rounded-2xl bg-white p-3 shadow-[0_16px_40px_-20px_rgba(26,17,14,0.55)] sm:w-[168px]">
        <p className="text-[10px] font-semibold text-muted">JOB-118</p>
        <p className="mt-0.5 text-[13px] font-bold leading-snug">Ravi · Today 10:30</p>
        <p className="text-[11px] text-brand">Scheduled visit</p>
      </div>
      <div className="pointer-events-none absolute bottom-[28%] left-0 z-20 hidden w-[168px] rounded-2xl bg-white p-3 shadow-[0_16px_40px_-20px_rgba(26,17,14,0.55)] sm:block">
        <p className="text-[10px] font-semibold text-[#128C7E]">WhatsApp</p>
        <p className="mt-1 text-[12px] leading-4 text-ink">Namaste Amit — Quote #42 sent from the phone.</p>
      </div>
      <div className="pointer-events-none absolute bottom-[10%] right-0 z-20 w-[160px] rounded-2xl bg-ink p-3 text-white shadow-[0_16px_40px_-20px_rgba(26,17,14,0.55)] sm:w-[180px]">
        <p className="text-[10px] uppercase tracking-[0.12em] text-white/50">Tax invoice</p>
        <p className="mt-0.5 text-[14px] font-bold">INV/26-27/0042</p>
        <p className="text-[11px] text-white/70">₹14,750 · UPI recorded</p>
      </div>
    </div>
  )
}
