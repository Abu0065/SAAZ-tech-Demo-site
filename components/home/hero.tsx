import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Building2 } from 'lucide-react'
import { InquiryButton } from '@/components/site/inquiry-modal'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="theme-dark relative isolate overflow-hidden bg-canvas pt-19">
      <Image
        src="/images/hero-telecom.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-right opacity-60"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/20" aria-hidden="true" />
      <div className="blueprint-grid absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_right,black,transparent_70%)]" aria-hidden="true" />

      <div className="container-saaz flex flex-col gap-8 py-24 lg:py-32">
        <p className="eyebrow flex items-center gap-3 text-ink-2">
          <span className="h-px w-10 bg-signal" aria-hidden="true" />
          {'Kuwait — Est. 2014'}
        </p>
        <h1 id="hero-title" className="t-hero max-w-4xl font-extrabold text-balance text-ink">
          Telecom, infrastructure and business delivery across <span className="text-signal">Kuwait</span>
        </h1>
        <p className="max-w-[60ch] text-lg leading-relaxed text-pretty text-ink-2">
          SAAZ Kuwait is a group of four companies delivering telecom rollout, contracting, artistic production and
          regional trading, with professional planning, quality execution and long-term support.
        </p>
        <div className="flex flex-wrap gap-3">
          <InquiryButton className="saaz-btn saaz-btn-primary">
            Request a Capability Brief
            <ArrowRight className="size-4" aria-hidden="true" />
          </InquiryButton>
          <Link href="/#divisions" className="saaz-btn saaz-btn-secondary">
            <Building2 className="size-4" aria-hidden="true" />
            Our Companies
          </Link>
        </div>
      </div>
    </section>
  )
}
