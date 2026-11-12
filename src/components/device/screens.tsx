import { Phone, StatusBar, TabBar } from '@/components/device/Phone'
import {
  Bell,
  Briefcase,
  CalendarDays,
  ChevronRight,
  CreditCard,
  FileText,
  Receipt,
  Settings,
  UserPlus,
  Wallet,
  Wrench,
} from 'lucide-react'

export function WelcomeScreen() {
  return (
    <Phone dark>
      <div
        className="flex h-full flex-col px-6 text-white"
        style={{ background: 'linear-gradient(145deg,#FE5E20,#ff7a3d 42%,#ffb070)' }}
      >
        <StatusBar light />
        <div className="mt-10 flex flex-col items-center text-center">
          <div className="grid h-16 w-16 place-items-center">
            <span className="inline-grid h-16 w-16 place-items-center overflow-hidden rounded-[22.4%] bg-white text-[#FE5E20] shadow-lg">
              <svg viewBox="0 -8 100 108" className="h-10 w-10" aria-hidden>
                <path d="M50 5L89 27.5V72.5L50 95L11 72.5V27.5Z" fill="currentColor" stroke="currentColor" strokeWidth="7" strokeLinejoin="round" />
                <path d="M59 20L65.5 -6L72 20Z" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
                <path d="M30 72V28H39L61 56V38L65.5 26L70 38V72H61L39 44V72Z" fill="#FFFFFF" />
              </svg>
            </span>
          </div>
          <p className="mt-4 text-2xl font-bold">NutBold</p>
          <p className="mt-1 text-[12px] leading-5 text-white/85">
            Field Service Management
            <br />
            for Indian Businesses
          </p>
        </div>
        <div className="mt-10 space-y-3 text-[12px]">
          {['Manage Jobs & Visits', 'Track Clients', 'Quotes & Invoices', 'Collect Payments (UPI)'].map(
            (label) => (
              <div key={label} className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/20">•</span>
                {label}
              </div>
            ),
          )}
        </div>
        <div className="mt-auto pb-8">
          <div className="rounded-2xl bg-white py-3 text-center text-[13px] font-bold text-[#FE5E20]">
            Get Started — It's Free
          </div>
          <p className="mt-3 text-center text-[12px] text-white/90">Join a team</p>
          <p className="mt-2 text-center text-[10px] text-white/70">14-day free trial. No credit card needed.</p>
        </div>
      </div>
    </Phone>
  )
}

function KpiCard({
  label,
  value,
  hint,
  bg,
  iconBg,
  Icon,
}: {
  label: string
  value: string
  hint?: string
  bg: string
  iconBg: string
  Icon: typeof Wallet
}) {
  return (
    <div className="rounded-[20px] p-2.5 shadow-[0_8px_20px_-16px_rgba(15,23,42,0.45)]" style={{ background: bg }}>
      <div className="flex items-start justify-between">
        <span
          className="grid h-7 w-7 place-items-center rounded-[9px] text-white"
          style={{ background: iconBg }}
        >
          <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
        </span>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
      </div>
      <p className="mt-2 text-[9px] font-semibold text-slate-500">{label}</p>
      <p className="text-[17px] font-bold leading-tight tracking-tight">{value}</p>
      {hint ? <p className="text-[9px] font-semibold text-[#16a34a]">{hint}</p> : null}
    </div>
  )
}

export function HomeScreen() {
  return (
    <Phone>
      <div className="relative h-full bg-[#F4F6FB] text-[#111827]">
        <div
          className="rounded-b-[32px] px-3.5 pb-10 pt-1"
          style={{ background: 'linear-gradient(165deg,#FE5E20 0%,#ff7a3d 52%,#ffb070 100%)' }}
        >
          <StatusBar light />
          <div className="mt-1 flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="relative shrink-0">
                <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-white/25 text-[13px] font-bold text-white ring-2 ring-white/40">
                  SE
                </span>
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-[#22c55e] ring-2 ring-white" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-bold leading-tight text-white">
                  Good Afternoon, Sharma
                </p>
                <p className="truncate text-[9px] text-white/80">Keep going, great things take time</p>
              </div>
            </div>
            <div className="flex shrink-0 gap-1.5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white/20 text-white">
                <Bell className="h-3.5 w-3.5" />
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white/20 text-white">
                <Settings className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/18 px-2.5 py-1 text-[10px] font-medium text-white">
            <CalendarDays className="h-3 w-3" />
            Thursday, 12 November 2026
          </div>
        </div>

        <div className="-mt-6 grid grid-cols-2 gap-2 px-3">
          <KpiCard
            label="Revenue"
            value="₹47,500"
            hint="This month"
            bg="#E7F8EE"
            iconBg="#22c55e"
            Icon={Wallet}
          />
          <KpiCard label="Active Jobs" value="2" bg="#FFF6E4" iconBg="#E8A317" Icon={Briefcase} />
          <KpiCard label="Quotes" value="1" bg="#FFE8D6" iconBg="#FE5E20" Icon={FileText} />
          <KpiCard label="Outstanding" value="₹1,770" bg="#FDE8EE" iconBg="#F43F5E" Icon={CreditCard} />
        </div>

        <div className="mt-3 px-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[12px] font-bold">Quick Actions</p>
            <p className="text-[10px] font-semibold text-[#FE5E20]">See All</p>
          </div>
          <div className="flex justify-between text-center text-[8px] font-semibold text-slate-600">
            {[
              { l: 'New Client', bg: '#FE5E20', Icon: UserPlus },
              { l: 'New Quote', bg: '#FF8A4C', Icon: FileText },
              { l: 'New Job', bg: '#C2410C', Icon: Wrench },
              { l: 'New Invoice', bg: '#22C55E', Icon: Receipt },
            ].map((a) => (
              <div key={a.l} className="flex w-[22%] flex-col items-center gap-1">
                <span
                  className="grid h-11 w-11 place-items-center rounded-[16px] text-white shadow-sm"
                  style={{ background: a.bg }}
                >
                  <a.Icon className="h-5 w-5" strokeWidth={2.2} />
                </span>
                {a.l}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 px-3">
          <div className="mb-1.5 flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-[12px] font-bold">
              <CalendarDays className="h-3.5 w-3.5 text-slate-500" />
              Today's Schedule
            </p>
            <p className="text-[10px] font-semibold text-[#FE5E20]">See All →</p>
          </div>
          <div className="rounded-[20px] bg-white px-3 py-3.5 text-center shadow-sm">
            <span className="mx-auto grid h-9 w-9 place-items-center rounded-2xl bg-slate-100 text-slate-400">
              <CalendarDays className="h-4 w-4" />
            </span>
            <p className="mt-1.5 text-[12px] font-bold">No visits today</p>
            <p className="text-[9px] text-slate-500">Enjoy your free day or add a new job</p>
          </div>
        </div>

        <div className="mt-3 px-3 pb-24">
          <div className="mb-1.5 flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-[12px] font-bold">
              <Briefcase className="h-3.5 w-3.5 text-slate-500" />
              Active Jobs
            </p>
            <p className="text-[10px] font-semibold text-[#FE5E20]">See All →</p>
          </div>
          <div className="space-y-1.5">
            {[
              ['AC split install', 'Amit Verma · Andheri', 'Today'],
              ['DB wiring — office', 'Meena · Bandra', 'In progress'],
            ].map(([t, s, st]) => (
              <div key={t} className="flex items-center justify-between rounded-[16px] bg-white px-3 py-2 shadow-sm">
                <div>
                  <p className="text-[11px] font-semibold">{t}</p>
                  <p className="text-[9px] text-slate-500">{s}</p>
                </div>
                <span className="rounded-full bg-[#FFF1EA] px-2 py-0.5 text-[8px] font-bold text-[#FE5E20]">
                  {st}
                </span>
              </div>
            ))}
          </div>
        </div>
        <TabBar />
      </div>
    </Phone>
  )
}

export function VoiceScreen() {
  return (
    <Phone>
      <div className="h-full bg-[#0B1220] px-5 text-white">
        <StatusBar light />
        <p className="mt-4 text-[11px] uppercase tracking-[0.18em] text-white/50">Voice assistant</p>
        <p className="mt-2 font-serif text-[26px] leading-tight">Prepare quotations by voice.</p>
        <p className="mt-3 text-[12px] leading-5 text-white/70">
          “Namaste. Two split ACs for Verma Properties, Andheri. Include copper piping and a 1-year AMC.”
        </p>
        <div className="mt-6 space-y-2 text-[11px]">
          {[
            ['Client', 'Amit Verma'],
            ['Line 1', 'Split AC install × 2'],
            ['Line 2', 'Copper piping 5m'],
            ['Rate source', 'Your catalog'],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between rounded-xl bg-white/10 px-3 py-2 ring-1 ring-white/10">
              <span className="text-white/50">{k}</span>
              <span>{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-[#FE5E20] text-xl shadow-[0_0_0_12px_rgba(254,94,32,0.22)]">
            ●
          </div>
        </div>
        <p className="mt-4 text-center text-[10px] text-white/50">Processed off-device by Groq</p>
      </div>
    </Phone>
  )
}

export function QuoteScreen() {
  return (
    <Phone>
      <div className="h-full bg-[#F4F6FB] text-[#0F172A]">
        <StatusBar />
        <div className="px-4">
          <p className="text-[10px] font-semibold text-slate-500">Quote QT-0042</p>
          <p className="text-[16px] font-bold">Verma Properties</p>
          <p className="text-[10px] text-slate-500">Valid until 18 Nov · GST 18%</p>
          <div className="mt-3 overflow-hidden rounded-2xl bg-white shadow-sm">
            {[
              ['Split AC 1.5T install', '₹12,500'],
              ['Copper piping', '₹2,400'],
              ['AMC 12 months', '₹3,000'],
            ].map(([n, p]) => (
              <div key={n} className="flex justify-between border-b border-slate-100 px-3 py-2.5 text-[11px]">
                <span>{n}</span>
                <span className="font-semibold">{p}</span>
              </div>
            ))}
            <div className="flex justify-between px-3 py-2.5 text-[12px] font-bold">
              <span>Total incl. GST</span>
              <span>₹21,122</span>
            </div>
          </div>
          <div className="mt-3 rounded-2xl bg-[#25D366]/12 p-3 text-[11px] leading-5">
            <p className="font-bold text-[#128C7E]">WhatsApp</p>
            <p className="mt-1 text-slate-700">
              Namaste Amit 🙏 Sharma Electricals sent you Quote #42 for ₹21,122. Valid until 18 Nov. Please
              reply to confirm.
            </p>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] font-semibold">
            <div className="rounded-xl bg-[#FE5E20] py-2.5 text-center text-white">Send WhatsApp</div>
            <div className="rounded-xl bg-white py-2.5 text-center ring-1 ring-slate-200">Preview PDF</div>
          </div>
        </div>
      </div>
    </Phone>
  )
}

export function JobsScreen() {
  return (
    <Phone>
      <div className="relative h-full bg-[#F4F6FB] text-[#0F172A]">
        <StatusBar />
        <div className="px-4">
          <p className="text-[16px] font-bold">Jobs</p>
          <p className="text-[10px] text-slate-500">Assign · schedule · visit</p>
          <div className="mt-3 space-y-2">
            {[
              ['JOB-118', 'AC split install', 'Ravi · Today 10:30', 'SCHEDULED', '#FE5E20'],
              ['JOB-117', 'DB wiring — office', 'Meena · In progress', 'IN PROGRESS', '#F79009'],
              ['JOB-116', 'RO service AMC', 'Complete · signed', 'COMPLETE', '#22C55E'],
            ].map(([n, t, s, st, c]) => (
              <div key={n} className="rounded-2xl bg-white p-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold">{n}</span>
                  <span className="rounded-full px-2 py-0.5 text-[8px] font-bold text-white" style={{ background: c }}>
                    {st}
                  </span>
                </div>
                <p className="mt-1 text-[12px] font-semibold">{t}</p>
                <p className="text-[10px] text-slate-500">{s}</p>
              </div>
            ))}
          </div>
        </div>
        <TabBar active="Jobs" />
      </div>
    </Phone>
  )
}

export function SignOffScreen() {
  return (
    <Phone>
      <div className="h-full bg-[#F4F6FB] px-4 text-[#0F172A]">
        <StatusBar />
        <p className="text-[10px] font-semibold text-slate-500">Visit complete</p>
        <p className="text-[16px] font-bold">Customer sign-off</p>
        <div className="mt-3 rounded-2xl bg-white p-3 shadow-sm">
          <p className="text-[12px] font-semibold">AC split install — Andheri West</p>
          <p className="text-[10px] text-slate-500">Amit Verma · 14, Andheri West</p>
          <div className="mt-3 grid grid-cols-3 gap-1">
            {['Before', 'Install', 'After'].map((p) => (
              <div key={p} className="aspect-square rounded-xl bg-slate-200 text-center text-[9px] leading-[4.5rem] text-slate-500">
                {p}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 rounded-2xl bg-white p-3 shadow-sm">
          <p className="text-[10px] text-slate-500">Signature</p>
          <svg viewBox="0 0 180 56" className="mt-1 h-12 w-full text-[#1E3A5F]" aria-hidden>
            <path
              d="M8 36c18-22 28 10 46-6 14-12 22 14 40 2 16-10 28 8 44-8 8-8 18 4 30 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
          <p className="text-[10px] font-semibold">Amit Verma · 4 Nov 2026, 1:14 PM</p>
        </div>
        <div className="mt-3 rounded-xl bg-[#22C55E] py-2.5 text-center text-[12px] font-bold text-white">
          Mark visit complete
        </div>
      </div>
    </Phone>
  )
}

export function InvoiceScreen() {
  return (
    <Phone>
      <div className="h-full bg-[#e8eef5] px-3 pt-2 text-[#0F172A]">
        <StatusBar />
        <div className="mx-auto mt-1 h-[92%] overflow-hidden rounded-sm bg-white shadow-md">
          <div className="bg-[#1E3A5F] px-3 py-2 text-white">
            <p className="text-[8px] uppercase tracking-widest text-white/70">Tax Invoice</p>
            <p className="text-[13px] font-bold">Sharma Electricals</p>
            <p className="text-[8px] text-white/80">GSTIN 27AABCS1234A1Z5 · Mumbai</p>
          </div>
          <div className="px-3 py-2 text-[8px] leading-4">
            <p>
              Bill to: Nair Builders Pvt Ltd
              <br />
              GSTIN 27AADCN3456B1ZC
            </p>
            <p className="mt-1 font-semibold">INV/26-27/0042</p>
            <table className="mt-2 w-full text-left">
              <thead className="bg-[#E8EEF5]">
                <tr>
                  <th className="p-1">HSN</th>
                  <th className="p-1">Particulars</th>
                  <th className="p-1">Amt</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-1">9954</td>
                  <td className="p-1">AC installation</td>
                  <td className="p-1">12,500</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-2">CGST 9% · SGST 9%</p>
            <p className="font-bold">Total ₹14,750</p>
            <p className="mt-1 italic">Rupees fourteen thousand seven hundred fifty only</p>
          </div>
        </div>
      </div>
    </Phone>
  )
}

export function PaymentScreen() {
  return (
    <Phone>
      <div className="h-full bg-[#F4F6FB] px-4 text-[#0F172A]">
        <StatusBar />
        <p className="text-[16px] font-bold">Record payment</p>
        <p className="text-[10px] text-slate-500">Books only — money stays in your UPI</p>
        <div className="mt-3 rounded-2xl bg-white p-3 shadow-sm">
          <p className="text-[11px] font-semibold">INV/26-27/0042 · ₹14,750</p>
          <p className="text-[10px] text-slate-500">Due 11 Nov · Nair Builders</p>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-[10px] font-semibold">
          {['UPI', 'Cash', 'Bank'].map((m, i) => (
            <div
              key={m}
              className={`rounded-xl py-3 text-center ${i === 0 ? 'bg-[#FE5E20] text-white' : 'bg-white ring-1 ring-slate-200'}`}
            >
              {m}
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-2xl bg-white p-3 text-[11px] shadow-sm">
          <p className="text-slate-500">UPI reference</p>
          <p className="font-semibold">GPay · 4 Nov · recorded</p>
        </div>
        <div className="mt-3 rounded-xl bg-white py-2.5 text-center text-[12px] font-bold ring-1 ring-slate-200">
          Generate receipt PDF
        </div>
        <p className="mt-3 text-[10px] leading-4 text-slate-500">
          Receipt is not a tax invoice. Overdue marks itself after the due date.
        </p>
      </div>
    </Phone>
  )
}

export function TeamScreen() {
  return (
    <Phone>
      <div className="h-full bg-[#F4F6FB] px-4 text-[#0F172A]">
        <StatusBar />
        <p className="text-[16px] font-bold">Team</p>
        <p className="text-[10px] text-slate-500">Owner-controlled invitations</p>
        <div className="mt-3 space-y-2">
          {[
            ['Kushal · Owner', 'GST, PAN, ITR, team, invoices'],
            ['Anjali · Admin', 'Collections, quotes, invites'],
            ['Meena · Supervisor', 'Quotes and field work'],
            ['Ravi · Technician', 'Assigned jobs, visits, sign-off'],
          ].map(([n, r]) => (
            <div key={n} className="rounded-2xl bg-white p-3 shadow-sm">
              <p className="text-[12px] font-semibold">{n}</p>
              <p className="text-[10px] text-slate-500">{r}</p>
            </div>
          ))}
        </div>
      </div>
    </Phone>
  )
}

export function ReportsScreen() {
  return (
    <Phone>
      <div className="h-full bg-[#F4F6FB] px-4 text-[#0F172A]">
        <StatusBar />
        <p className="text-[16px] font-bold">Reports</p>
        <p className="text-[10px] text-slate-500">Working paper for your CA</p>
        <div className="mt-3 rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold">ITR working paper</p>
          <p className="mt-1 text-[10px] leading-4 text-slate-500">
            A shop summary PDF for CA preparation. This is not electronic ITR filing and not a government form.
          </p>
          <div className="mt-3 rounded-xl bg-[#0B1220] py-2.5 text-center text-[11px] font-bold text-white">
            Download PDF
          </div>
        </div>
      </div>
    </Phone>
  )
}

export const productScreens = {
  welcome: WelcomeScreen,
  home: HomeScreen,
  voice: VoiceScreen,
  quote: QuoteScreen,
  jobs: JobsScreen,
  signoff: SignOffScreen,
  invoice: InvoiceScreen,
  payment: PaymentScreen,
  team: TeamScreen,
  reports: ReportsScreen,
} as const

export type ProductScreenId = keyof typeof productScreens
