import { ArrowRight } from 'lucide-react'
import { InquiryButton } from '@/components/site/inquiry-modal'

export function CtaBand({ title, body, label = 'Contact Us' }: { title: string; body: string; label?: string }) {
  return (
    <section aria-labelledby="cta-band-title" className="theme-dark blueprint-grid border-t-2 border-crimson-500 bg-canvas py-20">
      <div className="container-saaz flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 id="cta-band-title" className="t-h2 font-bold text-balance text-ink">{title}</h2>
          <p className="leading-relaxed text-ink-2">{body}</p>
        </div>
        <InquiryButton className="saaz-btn saaz-btn-primary">
          {label}
          <ArrowRight className="size-4" aria-hidden="true" />
        </InquiryButton>
      </div>
    </section>
  )
}
