import { ArrowRight, Globe2, Mail, MapPin, Phone } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { InquiryButton } from '@/components/site/inquiry-modal'
import { SITE } from '@/lib/site'

export function Presence() {
  const rows = [
    { icon: MapPin, term: 'Office', node: `${SITE.address.line}, ${SITE.address.country}` },
    { icon: Phone, term: 'Phone', node: <a href={SITE.phone.href} className="font-mono tabular-nums hover:text-signal">{SITE.phone.display}</a> },
    { icon: Mail, term: 'Email', node: <a href={`mailto:${SITE.email}`} className="hover:text-signal">{SITE.email}</a> },
    { icon: Globe2, term: 'Coverage', node: 'Kuwait' },
  ]
  return (
    <section id="presence" aria-labelledby="presence-title" className="section-py bg-canvas">
      <div className="container-saaz grid gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="flex flex-col gap-10 lg:col-span-3">
          <SectionHeading id="presence-title" index="03" eyebrow="Kuwait presence" title="Based in Mirqab, Kuwait City" />
          <dl className="grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2">
            {rows.map(({ icon: Icon, term, node }) => (
              <div key={term} className="flex flex-col gap-3 bg-surface p-6">
                <dt className="flex items-center gap-2 eyebrow text-ink-muted">
                  <Icon className="size-4 text-signal" aria-hidden="true" />
                  {term}
                </dt>
                <dd className="text-ink">{node}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside aria-labelledby="cta-title" className="theme-dark saaz-card blueprint-grid flex flex-col gap-6 bg-canvas p-8 lg:col-span-2">
          <div className="flex flex-col gap-3">
            <p className="eyebrow text-signal">Project inquiry</p>
            <h2 id="cta-title" className="t-h3 font-bold text-ink">
              Tell us what you need
            </h2>
            <p className="text-sm leading-relaxed text-ink-2">
              Send details of your telecom rollout, managed service, support or implementation requirement and our team will connect with you.
            </p>
          </div>
          <InquiryButton className="saaz-btn saaz-btn-primary mt-auto">
            Request a Capability Brief
            <ArrowRight className="size-4" aria-hidden="true" />
          </InquiryButton>
        </aside>
      </div>
    </section>
  )
}
