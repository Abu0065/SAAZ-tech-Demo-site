import { ArrowRight } from 'lucide-react'
import { InquiryButton } from '@/components/site/inquiry-modal'

export function PartnerCta() {
  return (
    <section aria-labelledby="partner-cta-title" className="theme-dark blueprint-grid border-t-2 border-crimson-500 bg-canvas py-20">
      <div className="container-saaz flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 id="partner-cta-title" className="t-h2 font-bold text-balance text-ink">
            Partner with SAAZ Kuwait
          </h2>
          <p className="leading-relaxed text-ink-2">
            Connect with us for telecom infrastructure services, network rollout, managed services, security systems, and
            enterprise technology solutions.
          </p>
        </div>
        <InquiryButton className="saaz-btn saaz-btn-primary">
          Contact Us
          <ArrowRight className="size-4" aria-hidden="true" />
        </InquiryButton>
      </div>
    </section>
  )
}
