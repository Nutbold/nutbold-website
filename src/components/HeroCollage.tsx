function Card({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={`absolute z-20 rounded-2xl bg-white p-3 shadow-[0_18px_40px_-24px_rgba(26,17,14,0.45)] ring-1 ring-black/[0.04] ${className}`}
    >
      {children}
    </div>
  )
}

export function HeroCollage() {
  return (
    <div className="relative mx-auto min-h-[380px] w-full max-w-[520px] select-none sm:min-h-[460px]" aria-hidden>
      <svg
        className="pointer-events-none absolute inset-0 hidden h-full w-full text-ink/20 sm:block"
        viewBox="0 0 520 560"
        fill="none"
      >
        <path
          d="M70 90 C 120 140, 160 180, 250 240 C 340 300, 390 200, 430 130"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="6 7"
          strokeLinecap="round"
        />
        <path
          d="M90 340 C 150 300, 200 320, 250 360 C 310 410, 360 430, 410 400"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="6 7"
          strokeLinecap="round"
        />
      </svg>

      <img
        src="/brand/hero-site.jpg"
        alt=""
        className="absolute left-2 top-6 hidden h-16 w-16 rounded-full object-cover ring-4 ring-white sm:block lg:left-4"
      />

      <Card className="left-0 top-24 hidden w-[168px] sm:block lg:top-28">
        <p className="text-[10px] font-semibold text-brand">Quote QT-0042</p>
        <p className="mt-1 text-[13px] font-bold text-ink">AC split install</p>
        <p className="text-[11px] text-muted">Verma Properties · Andheri</p>
        <p className="mt-2 text-[12px] font-semibold text-ink">₹21,122 incl. GST</p>
      </Card>

      <Card className="right-0 top-4 hidden w-[190px] sm:block lg:right-1 lg:top-8">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-semibold text-muted">JOB-118</p>
          <span className="rounded-full bg-[#FFF1EA] px-2 py-0.5 text-[9px] font-bold text-brand">Scheduled</span>
        </div>
        <p className="mt-1 text-[13px] font-bold text-ink">Ravi · Today 10:30</p>
        <p className="text-[11px] text-muted">Visit on the calendar</p>
      </Card>

      <img
        src="/brand/hero-technician.jpg"
        alt="Illustrated NutBold field technician"
        className="relative z-10 mx-auto h-[340px] w-auto object-contain object-bottom sm:h-[400px] lg:h-[440px]"
      />

      <Card className="bottom-24 left-0 hidden w-[160px] sm:block">
        <p className="text-[10px] font-semibold text-[#128C7E]">WhatsApp</p>
        <p className="mt-1 text-[12px] leading-4 text-ink">Namaste Amit — Quote #42 sent from the phone.</p>
      </Card>

      <Card className="bottom-8 right-0 w-[min(100%,200px)] bg-ink text-white ring-0">
        <p className="text-[10px] uppercase tracking-[0.14em] text-white/55">Tax invoice</p>
        <p className="mt-1 text-[15px] font-bold">INV/26-27/0042</p>
        <p className="text-[11px] text-white/70">Sharma Electricals · GSTIN on the PDF</p>
        <p className="mt-2 text-[18px] font-bold">₹14,750</p>
        <p className="text-[10px] text-white/50">UPI recorded in the books</p>
      </Card>
    </div>
  )
}
