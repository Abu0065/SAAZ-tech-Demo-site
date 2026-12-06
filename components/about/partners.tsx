import Link from 'next/link'
import { SectionHeading } from '@/components/site/section-heading'
import { clientLogos } from '@/lib/media'

export function Partners() {
  return (
    <section id="clients" aria-labelledby="partners-title" className="section-py bg-canvas">
      <div className="container-saaz flex flex-col gap-10">
        <SectionHeading
          id="partners-title"
          index="06"
          eyebrow="Clients & partners"
          title="Our clients and partners"
          description="SAAZ Kuwait works with trusted clients and business partners across telecom, infrastructure, enterprise solutions, managed services, and technology projects in Kuwait."
        />
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-3 lg:grid-cols-6">
          {clientLogos.slice(0, 12).map((l) => (
            <li key={l.src} className="flex aspect-[3/2] items-center justify-center bg-white p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.src} alt={l.alt} width={240} height={160} loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />
            </li>
          ))}
        </ul>
        <Link href="/clients" className="saaz-btn saaz-btn-secondary self-start">View all clients</Link>
      </div>
    </section>
  )
}
