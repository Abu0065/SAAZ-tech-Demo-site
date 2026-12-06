import { BadgeCheck, ShieldCheck, Timer, Users } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'

const reasons = [
  { icon: Users, title: 'Experienced workforce', body: 'Skilled engineers, supervisors, technicians, and project managers.' },
  { icon: BadgeCheck, title: 'Quality execution', body: 'Reliable project delivery with strong quality standards.' },
  { icon: ShieldCheck, title: 'Safety first', body: 'Safe working practices across telecom and infrastructure projects.' },
  { icon: Timer, title: 'Timely delivery', body: 'Planned coordination and on-time project completion.' },
]

export function WhyChoose() {
  return (
    <section id="why" aria-labelledby="why-title" className="section-py bg-canvas">
      <div className="container-saaz flex flex-col gap-12">
        <SectionHeading
          id="why-title"
          index="03"
          eyebrow="Why choose us"
          title="A reliable telecom and infrastructure partner"
          description="Trusted for technical expertise, professional execution, operations and maintenance, managed services, and complete infrastructure support."
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, body }) => (
            <li key={title} className="saaz-card saaz-card-interactive flex flex-col gap-5 p-7">
              <Icon className="size-7 text-signal" aria-hidden="true" />
              <h3 className="t-h3 font-semibold text-ink">{title}</h3>
              <p className="text-sm leading-relaxed text-ink-2">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
