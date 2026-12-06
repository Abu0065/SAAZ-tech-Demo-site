import type { Metadata } from 'next'
import { Mail, MapPin, Phone, ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/site/page-hero'
import { InquiryButton } from '@/components/site/inquiry-modal'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact SAAZ Kuwait for telecom infrastructure services, network rollout, BTS installation, managed services and project enquiries.',
}

export default function ContactPage() {
  const rows = [
    { icon: MapPin, term: 'Business address', node: <>SAAZ Kuwait, {SITE.address.line}</> },
    { icon: Phone, term: 'Phone', node: <a href={SITE.phone.href} className="font-mono tabular-nums hover:text-signal">{SITE.phone.display}</a> },
    { icon: Mail, term: 'Email', node: <a href={`mailto:${SITE.email}`} className="hover:text-signal">{SITE.email}</a> },
  ]
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Contact"
        title="Contact SAAZ Kuwait"
        lead="Connect with us for telecom infrastructure services, network rollout, managed services, technical support, and project enquiries."
      />
      <section aria-labelledby="contact-title" className="section-py bg-canvas">
        <div className="container-saaz grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-8">
            <h2 id="contact-title" className="t-h2 font-bold text-ink">Contact info</h2>
            <dl className="flex flex-col">
              {rows.map(({ icon: Icon, term, node }) => (
                <div key={term} className="flex items-start gap-4 border-t border-hairline py-5">
                  <Icon className="mt-1 size-5 shrink-0 text-signal" aria-hidden="true" />
                  <div className="flex flex-col gap-1">
                    <dt className="eyebrow text-ink-muted">{term}</dt>
                    <dd className="text-ink">{node}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Social media">
              {SITE.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-mono text-xs tracking-[0.06em] text-ink-2 uppercase hover:text-signal">
                    {s.label}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            <InquiryButton className="saaz-btn saaz-btn-primary self-start">
              Send an inquiry
              <ArrowRight className="size-4" aria-hidden="true" />
            </InquiryButton>
          </div>
          <div className="saaz-card h-96 lg:h-auto lg:min-h-[28rem]">
            <iframe
              title="Map showing the SAAZ Kuwait office in Mirqab, Kuwait City"
              src="https://maps.google.com/maps?q=10%20Abdulaziz%20Hamad%20Al%20Saqer%20St%2C%20Kuwait%20City%2C%20Kuwait&t=m&z=14&output=embed&iwloc=near"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  )
}
