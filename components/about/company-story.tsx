import { SectionHeading } from '@/components/site/section-heading'

const points = [
  'End-to-end telecom infrastructure services, network deployment, and project management support.',
  'Reliable managed services, operations & maintenance, technical support, and quality-focused execution.',
]

export function CompanyStory() {
  return (
    <section aria-labelledby="story-title" className="section-py bg-canvas">
      <div className="container-saaz grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7 flex flex-col gap-8">
          <SectionHeading id="story-title" index="01" eyebrow="Welcome" title="Welcome to SAAZ Kuwait" />
          <div className="flex max-w-[65ch] flex-col gap-5 leading-relaxed text-ink-2">
            <p>
              SAAZ Kuwait is a trusted telecom infrastructure and technology solutions company delivering telecom network
              rollout, BTS installation and commissioning, transmission implementation, managed services, civil and
              electro-mechanical works, security systems, and enterprise solutions across Kuwait.
            </p>
            <p>
              Established in 2014, we work with experienced engineers, supervisors, technicians, and project managers to
              deliver reliable infrastructure solutions with quality, safety, and timely execution.
            </p>
          </div>
        </div>
        <aside aria-label="Service highlights" className="theme-dark saaz-card flex flex-col gap-6 bg-surface p-8 lg:col-span-5 lg:self-start">
          <p className="eyebrow text-signal">Est. 2014</p>
          <ul className="flex flex-col">
            {points.map((p) => (
              <li key={p} className="border-t border-hairline py-4 leading-relaxed text-ink-2 first:border-t-0 first:pt-0">
                {p}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
