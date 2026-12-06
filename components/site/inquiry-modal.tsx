'use client'

import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react'
import { SITE } from '@/lib/site'
import { CircleCheck, Mail, MapPin, Phone, Send, X } from 'lucide-react'

type InquiryContextValue = { open: () => void }

const InquiryContext = createContext<InquiryContextValue | null>(null)

export function useInquiry() {
  const ctx = useContext(InquiryContext)
  if (!ctx) throw new Error('useInquiry must be used within InquiryProvider')
  return ctx
}

const services = [
  'Telecom Network Infrastructure Rollout',
  'Full Turnkey Telecom Solutions',
  'Operations & Maintenance',
  'Managed Services',
  'Technical Support Services',
  'Telecom Implementation Solutions',
]

const contact = [
  { icon: Phone, text: SITE.phone.display },
  { icon: Mail, text: SITE.email },
  { icon: MapPin, text: `${SITE.address.line}, ${SITE.address.country}` },
]

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [phoneError, setPhoneError] = useState('')
  const titleId = useId()
  const descId = useId()
  const triggerRef = useRef<HTMLElement | null>(null)

  const open = useCallback(() => {
    setSubmitted(false)
    setPhoneError('')
    setFormError('')
    triggerRef.current = document.activeElement as HTMLElement | null
    document.documentElement.style.overflow = 'hidden'
    dialogRef.current?.showModal()
  }, [])

  const close = () => dialogRef.current?.close()

  // Native <dialog> handles Escape + focus trap; restore scroll and focus on any close path.
  useEffect(() => {
    const el = dialogRef.current
    if (!el) return
    const onClose = () => {
      document.documentElement.style.overflow = ''
      triggerRef.current?.focus()
    }
    el.addEventListener('close', onClose)
    return () => el.removeEventListener('close', onClose)
  }, [])

  const [sending, setSending] = useState(false)
  const [formError, setFormError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const phone = String(data.phone ?? '').replace(/\s/g, '')
    if (!/^[2569]\d{7}$/.test(phone)) {
      setPhoneError('Enter a valid 8-digit Kuwait number (starting with 2, 5, 6 or 9).')
      return
    }
    setPhoneError('')
    setFormError('')
    setSending(true)
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, phone }),
      })
      if (res.status === 422) {
        const { errors } = await res.json()
        if (errors?.phone) setPhoneError(errors.phone)
        else setFormError('Please check the form and try again.')
        return
      }
      if (!res.ok) throw new Error(String(res.status))
      setSubmitted(true)
      form.reset()
    } catch {
      setFormError(`We could not send your request. Please call ${SITE.phone.display} or email ${SITE.email}.`)
    } finally {
      setSending(false)
    }
  }

  const inputClass =
    'w-full rounded-sm border border-hairline bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-signal focus:outline-none focus:ring-2 focus:ring-signal/20'

  return (
    <InquiryContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        aria-describedby={descId}
        aria-modal="true"
        onClick={(e) => {
          if (e.target === dialogRef.current) close()
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-lg bg-transparent p-0 text-ink shadow-2xl"
      >
        <div className="grid max-h-[90dvh] overflow-y-auto bg-surface md:grid-cols-5">
          <aside className="theme-dark blueprint-grid flex flex-col gap-8 bg-canvas p-8 text-ink md:col-span-2">
            <div className="flex flex-col gap-3">
              <p className="eyebrow text-signal">Capability brief</p>
              <h2 id={titleId} className="t-h3 font-bold text-balance">
                Request the SAAZ capability brief
              </h2>
              <p id={descId} className="text-sm leading-relaxed text-ink-2">
                Tell us the scope you are evaluating. Our team will connect with you shortly.
              </p>
            </div>
            <ul className="flex flex-col gap-5 text-sm text-ink-2">
              {contact.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden="true" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </aside>

          <div className="relative p-8 md:col-span-3">
            <button
              type="button"
              onClick={close}
              aria-label="Close inquiry form"
              className="absolute top-4 right-4 rounded-sm p-2 text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            {submitted ? (
              <div className="flex min-h-80 flex-col items-center justify-center gap-4 text-center" role="status">
                <CircleCheck className="size-12 text-signal" aria-hidden="true" />
                <h3 className="t-h3 font-bold">Request received</h3>
                <p className="max-w-sm text-sm leading-relaxed text-ink-2">
                  Thank you. A member of our team will send the capability brief and follow up shortly.
                </p>
                <button type="button" onClick={close} className="saaz-btn saaz-btn-secondary mt-2">
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-sm font-medium">
                    Full name
                    <input name="name" autoFocus required autoComplete="name" className={inputClass} placeholder="Ahmad Al-Sabah" />
                  </label>
                  <label className="flex flex-col gap-1.5 text-sm font-medium">
                    Organisation
                    <input name="company" autoComplete="organization" className={inputClass} placeholder="Company or ministry" />
                  </label>
                  <label className="flex flex-col gap-1.5 text-sm font-medium">
                    Work email
                    <input name="email" type="email" required autoComplete="email" className={inputClass} placeholder="you@company.com" />
                  </label>
                  <div className="flex flex-col gap-1.5 text-sm font-medium">
                    <label htmlFor="inquiry-phone">Phone</label>
                    <div className="flex rounded-sm border border-hairline focus-within:border-signal focus-within:ring-2 focus-within:ring-signal/20">
                      <span className="flex items-center gap-1.5 border-r border-hairline bg-surface-subtle px-3 font-mono text-sm text-ink">
                        <span aria-hidden="true" className="text-[11px] text-ink-muted">KW</span>
                        +965
                      </span>
                      <input
                        id="inquiry-phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={9}
                        required
                        autoComplete="tel-national"
                        placeholder="5000 0000"
                        aria-invalid={phoneError ? true : undefined}
                        aria-describedby={phoneError ? 'inquiry-phone-hint inquiry-phone-error' : 'inquiry-phone-hint'}
                        className="w-full min-w-0 rounded-r-sm bg-surface px-3 py-2.5 font-mono text-sm tabular-nums placeholder:text-ink-muted focus:outline-none"
                      />
                    </div>
                    <p id="inquiry-phone-hint" className="text-xs font-normal leading-relaxed text-ink-muted">
                      8 digits, no country code. Mobiles start with 5, 6 or 9; landlines with 2.
                    </p>
                  </div>
                </div>
                {phoneError && (
                  <p id="inquiry-phone-error" role="alert" className="text-sm text-signal">
                    {phoneError}
                  </p>
                )}
                <label className="flex flex-col gap-1.5 text-sm font-medium">
                  Area of interest
                  <select name="service" className={inputClass} defaultValue={services[0]}>
                    {services.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-1.5 text-sm font-medium">
                  Requirement
                  <textarea
                    name="message"
                    rows={4}
                    required
                    className={`${inputClass} resize-none`}
                    placeholder="Scope, location, timeline, compliance requirements..."
                  />
                </label>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                {formError && (
                  <p role="alert" className="text-sm text-signal">
                    {formError}
                  </p>
                )}
                <button type="submit" disabled={sending} aria-busy={sending} className="saaz-btn saaz-btn-primary mt-2">
                  {sending ? 'Sending…' : 'Request Capability Brief'}
                  <Send className="size-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </dialog>
    </InquiryContext.Provider>
  )
}

export function InquiryButton({
  children,
  className,
  onOpen,
}: {
  children: React.ReactNode
  className?: string
  onOpen?: () => void
}) {
  const { open } = useInquiry()
  return (
    <button
      type="button"
      onClick={() => {
        onOpen?.()
        open()
      }}
      className={className}
    >
      {children}
    </button>
  )
}
