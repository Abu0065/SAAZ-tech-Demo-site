import { Building2, HardHat, RadioTower, ShieldCheck } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'

const sectors = [
  {
    icon: RadioTower,
    name: 'Telecom Operators',
    body: 'Telecom network rollout, BTS installation, transmission implementation and O&M support.',
  },
  {
    icon: Building2,
    name: 'Enterprise Companies',
    body: 'Enterprise networking, data centre support, security systems and technology solutions.',
  },
  {
    icon: HardHat,
    name: 'Infrastructure Projects',
    body: 'Civil works, electro-mechanical services, tower infrastructure and project execution.',
  },
  {
    icon: ShieldCheck,
    name: 'Security & Surveillance',
    body: 'CCTV, monitoring systems, access control and integrated security infrastructure.',
  },
]

export function Sectors() {
  return (
    <section id="sectors" aria-labelledby="sectors-title" className="section-py bg-surface">
      <div className="container-saaz flex flex-col gap-12">
        <SectionHeading
          id="sectors-title"
          index="02"
          eyebrow="Sectors"
          title="Sectors we serve"
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map(({ icon: Icon, name, body }) => (
            <li key={name} className="saaz-card saaz-card-interactive flex flex-col gap-5 bg-canvas p-7">
              <Icon className="size-7 text-signal" aria-hidden="true" />
              <h3 className="t-h3 font-semibold text-ink">{name}</h3>
              <p className="text-sm leading-relaxed text-ink-2">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
