const themes = [
  {
    id: 'classic',
    label: 'Classic GST',
    head: '#111827',
    table: '#F3F4F6',
    ink: '#111827',
  },
  {
    id: 'navy',
    label: 'Navy professional',
    head: '#1E3A5F',
    table: '#E8EEF5',
    ink: '#0F172A',
  },
  {
    id: 'saffron',
    label: 'Saffron',
    head: '#FE5E20',
    table: '#FFF1EA',
    ink: '#1C1917',
  },
] as const

function Paper({
  theme,
  rotate,
}: {
  theme: (typeof themes)[number]
  rotate: string
}) {
  return (
    <article
      className={`relative w-[min(100%,280px)] origin-bottom bg-white shadow-[0_24px_50px_-24px_rgba(11,18,32,0.45)] ${rotate}`}
      style={{ color: theme.ink }}
    >
      <div className="px-4 py-3 text-white" style={{ background: theme.head }}>
        <p className="text-[10px] uppercase tracking-[0.18em] text-white/70">Tax Invoice</p>
        <p className="font-serif text-xl">Sharma Electricals</p>
        <p className="text-[10px] text-white/80">GSTIN 27AABCS1234A1Z5 · PAN AABCS1234A</p>
      </div>
      <div className="p-4 text-[11px] leading-5">
        <p>INV/26-27/0042 · 4 Nov 2026</p>
        <p>Bill to: Nair Builders Pvt Ltd · GSTIN 27AADCN3456B1ZC</p>
        <table className="mt-3 w-full">
          <thead style={{ background: theme.table }}>
            <tr>
              <th className="p-1.5 text-left font-semibold">HSN</th>
              <th className="p-1.5 text-left font-semibold">Particulars</th>
              <th className="p-1.5 text-right font-semibold">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-1.5">9954</td>
              <td className="p-1.5">Split AC installation</td>
              <td className="p-1.5 text-right">12,500.00</td>
            </tr>
          </tbody>
        </table>
        <p className="mt-3">CGST 9% · SGST 9% · Amount in words included</p>
        <p className="mt-1 font-semibold">Filename: Invoice-INV-26-27-0042-Sharma-Electricals.pdf</p>
        <p className="mt-3 text-[10px] uppercase tracking-[0.14em] text-muted">{theme.label}</p>
      </div>
    </article>
  )
}

export function GstPapers() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-4 py-4">
      <Paper theme={themes[0]} rotate="-rotate-6" />
      <Paper theme={themes[1]} rotate="rotate-0 lg:-mt-6" />
      <Paper theme={themes[2]} rotate="rotate-6" />
    </div>
  )
}
