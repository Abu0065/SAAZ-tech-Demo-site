import { Compass, Target } from 'lucide-react'

const items = [
  {
    icon: Target,
    label: 'Our Mission',
    body: 'To deliver quality telecom infrastructure and technology solutions with safety, reliability, and timely execution.',
  },
  {
    icon: Compass,
    label: 'Our Vision',
    body: 'To become a trusted telecom and technology solutions provider across Kuwait.',
  },
]

export function MissionVision() {
  return (
    <section id="mission" aria-labelledby="mv-title" className="theme-dark section-py bg-canvas">
      <div className="container-saaz flex flex-col gap-10">
        <h2 id="mv-title" className="t-h2 max-w-2xl font-bold text-balance text-ink">
          Reliable telecom and technology direction
        </h2>
        <ul className="grid gap-6 md:grid-cols-2">
          {items.map(({ icon: Icon, label, body }) => (
            <li key={label} className="saaz-card saaz-card-interactive flex flex-col gap-5 p-8 lg:p-10">
              <div className="flex items-center gap-3">
                <Icon className="size-6 text-signal" aria-hidden="true" />
                <h3 className="eyebrow text-signal">{label}</h3>
              </div>
              <p className="t-h3 font-heading font-bold text-balance text-ink">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
