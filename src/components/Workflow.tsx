import { DeviceStage } from '@/components/device/Phone'
import {
  HomeScreen,
  InvoiceScreen,
  JobsScreen,
  PaymentScreen,
  QuoteScreen,
  SignOffScreen,
  VoiceScreen,
} from '@/components/device/screens'
import { useEffect, useRef, useState } from 'react'

const steps = [
  {
    id: 'client',
    kicker: '01',
    title: 'Client enquiry',
    body: 'A shop owner captures the customer, site and requirement instead of leaving it in a WhatsApp chat.',
    Screen: HomeScreen,
  },
  {
    id: 'voice',
    kicker: '02',
    title: 'Speak the work',
    body: 'Dictate in Indian languages. Groq drafts a structured quotation off-device. Catalog rates fill the lines so they are not ₹0.',
    Screen: VoiceScreen,
  },
  {
    id: 'quote',
    kicker: '03',
    title: 'Professional quote',
    body: 'Line items, GST, validity, follow-up, duplicate, decline or expire. Convert an approved quote into a job or invoice.',
    Screen: QuoteScreen,
  },
  {
    id: 'whatsapp',
    kicker: '04',
    title: 'Send on WhatsApp',
    body: 'NutBold opens the customer chat with a Namaste message. Share the PDF separately from the phone — a WhatsApp link cannot attach a file.',
    Screen: QuoteScreen,
  },
  {
    id: 'job',
    kicker: '05',
    title: 'Job and visit',
    body: 'Assign a technician, put the visit on the calendar, complete the work, collect a signature, and keep job photographs.',
    Screen: JobsScreen,
  },
  {
    id: 'sign',
    kicker: '06',
    title: 'Customer sign-off',
    body: 'The visit is not finished until the customer signs. The shop keeps a record of who accepted the work and when.',
    Screen: SignOffScreen,
  },
  {
    id: 'gst',
    kicker: '07',
    title: 'GST tax invoice',
    body: 'Preview Classic GST, Navy or Saffron layouts. GSTIN, PAN, HSN, CGST/SGST or IGST, amount in words, professional filenames.',
    Screen: InvoiceScreen,
  },
  {
    id: 'pay',
    kicker: '08',
    title: 'Record UPI or cash',
    body: 'Record the payment. Money still moves in GPay, PhonePe or the bank. Generate a receipt PDF. Overdue marks itself after the due date.',
    Screen: PaymentScreen,
  },
] as const

export function Workflow() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const observers = refs.current.map((el, i) => {
      if (!el) return null
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(i)
        },
        { threshold: 0.55, rootMargin: '-20% 0px -35% 0px' },
      )
      io.observe(el)
      return io
    })
    return () => observers.forEach((o) => o?.disconnect())
  }, [])

  const Screen = steps[active].Screen

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_340px]">
      <div className="lg:hidden">
        <DeviceStage caption={steps[active].title} tone="white">
          <Screen />
        </DeviceStage>
      </div>
      <ol className="space-y-0">
        {steps.map((step, i) => (
          <li
            key={step.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            className={`border-l-2 py-8 pl-6 transition ${
              i === active ? 'border-brand' : 'border-line'
            }`}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
              {step.kicker}
            </p>
            <h3 className="mt-1 font-serif text-3xl">{step.title}</h3>
            <p className="mt-2 max-w-xl text-[15px] leading-7 text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
      <div className="hidden lg:sticky lg:top-24 lg:block">
        <DeviceStage
          caption="Illustrative reconstruction of the NutBold 1.1.0 Android screens."
          tone="white"
        >
          <Screen />
        </DeviceStage>
      </div>
    </div>
  )
}
