import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { SectionHeading } from '@/components/site/section-heading'
import { StatStrip } from '@/components/site/stat-strip'
import { CtaBand } from '@/components/site/cta-band'
import { clientLogos } from '@/lib/media'

export const metadata: Metadata = {
  title: 'Clients',
  description: 'Clients and business partners of SAAZ Kuwait across telecom, infrastructure, retail, enterprise and technology sectors.',
}

const segments = ['Telecom Operators', 'Infrastructure Companies', 'Enterprise Customers', 'Technology Partners', 'Retail Groups', 'Industrial Projects']

export default function ClientsPage() {
  return (
    <>
      <PageHero
        crumb="Clients"
        eyebrow="Our clients"
        title="Trusted by clients and business partners"
        lead="SAAZ Kuwait works with trusted clients, telecom partners, enterprise customers, infrastructure companies, and technology solution providers."
      />
      <StatStrip
        stats={[
          { value: '12+', label: 'Years experience' },
          { value: 'Telecom', label: 'Infrastructure focus' },
          { value: 'Reliable', label: 'Project support' },
          { value: '6', label: 'Client segments' },
        ]}
      />
      <section aria-labelledby="logos-title" className="section-py bg-canvas">
        <div className="container-saaz flex flex-col gap-10">
          <SectionHeading id="logos-title" index="01" eyebrow="Clients & partners" title="Organizations we have worked with" description="Our client network includes organizations from telecom, infrastructure, retail, enterprise, and technology-driven sectors." />
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-3 lg:grid-cols-6">
            {clientLogos.map((l) => (
              <li key={l.src} className="flex aspect-[3/2] items-center justify-center bg-white p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.src} alt={l.alt} width={240} height={160} loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="seg-title" className="section-py bg-surface">
        <div className="container-saaz flex flex-col gap-10">
          <SectionHeading id="seg-title" index="02" eyebrow="Client segments" title="Industries and sectors we support" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {segments.map((s) => (
              <li key={s} className="saaz-card saaz-card-interactive p-6 font-heading font-semibold text-ink">{s}</li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Looking for a reliable telecom and infrastructure partner?" body="Connect with SAAZ Kuwait for telecom network rollout, technical support, managed services, implementation support, and infrastructure project execution." label="Partner With Us" />
    </>
  )
}
