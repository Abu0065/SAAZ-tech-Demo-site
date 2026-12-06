import { Building2, Cable, HardHat, Radio, RadioTower, Server, ShieldCheck, Wrench } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'

const expertise = [
  { icon: RadioTower, title: 'Telecom Infrastructure Rollout' },
  { icon: Radio, title: 'BTS Installation & Commissioning' },
  { icon: Cable, title: 'Transmission Implementation' },
  { icon: Wrench, title: 'Operations & Maintenance' },
  { icon: Server, title: 'Managed Services' },
  { icon: HardHat, title: 'Civil & Electro-Mechanical Works' },
  { icon: ShieldCheck, title: 'Security & Surveillance Systems' },
  { icon: Building2, title: 'Enterprise Solutions' },
]

export function CoreExpertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="section-py bg-surface">
      <div className="container-saaz flex flex-col gap-12">
        <SectionHeading id="expertise-title" index="04" eyebrow="Core expertise" title="Complete telecom and technology support" />
        <ul className="grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map(({ icon: Icon, title }) => (
            <li key={title} className="group flex flex-col gap-4 bg-canvas p-7 transition-colors hover:bg-surface-subtle">
              <Icon className="size-6 text-ink transition-colors group-hover:text-signal" aria-hidden="true" />
              <h3 className="font-heading font-semibold text-ink">{title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
