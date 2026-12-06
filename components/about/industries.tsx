import { Building2, Cpu, Database, Factory, HardHat, Landmark, RadioTower, ShieldCheck } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'

const industries = [
  { icon: RadioTower, name: 'Telecom Operators' },
  { icon: Building2, name: 'Enterprise Organizations' },
  { icon: HardHat, name: 'Infrastructure Companies' },
  { icon: Database, name: 'Data Centers' },
  { icon: Landmark, name: 'Government Projects' },
  { icon: Factory, name: 'Industrial Facilities' },
  { icon: Cpu, name: 'Technology Service Providers' },
  { icon: ShieldCheck, name: 'Security Projects' },
]

export function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="theme-dark section-py bg-canvas">
      <div className="container-saaz flex flex-col gap-12">
        <SectionHeading id="industries-title" index="05" eyebrow="Industries we serve" title="Serving multiple business sectors" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map(({ icon: Icon, name }) => (
            <li key={name} className="saaz-card saaz-card-interactive flex items-center gap-4 p-6">
              <Icon className="size-6 shrink-0 text-signal" aria-hidden="true" />
              <h3 className="font-heading font-semibold text-ink">{name}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
