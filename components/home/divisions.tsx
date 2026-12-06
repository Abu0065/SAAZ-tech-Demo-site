import { SectionHeading } from '@/components/site/section-heading'
import { divisions } from '@/lib/content'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Divisions({ tone = 'light', index = '01' }: { tone?: 'light' | 'dark'; index?: string }) {
  return (
    <section
      id="divisions"
      aria-labelledby="divisions-title"
      className={cn('section-py bg-canvas', tone === 'dark' && 'theme-dark')}
    >
      <div className="container-saaz flex flex-col gap-12">
        <SectionHeading
          id="divisions-title"
          index={index}
          eyebrow="Operating divisions"
          title="Four companies. One group."
          description="Technology, contracting, artistic production and regional trading, delivered by four SAAZ companies."
        />
        <ul className="grid gap-6 md:grid-cols-2">
          {divisions.map(({ icon: Icon, name, slug, discipline, scope, capabilities }, i) => (
            <li key={name} className="saaz-card saaz-card-interactive flex flex-col gap-6 p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="flex size-12 items-center justify-center rounded-sm border border-hairline bg-surface-subtle text-signal">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span className="eyebrow text-ink-muted">{`Company 0${i + 1}`}</span>
              </div>
              <div className="flex flex-col gap-3">
                <p className="eyebrow text-signal">{discipline}</p>
                <h3 className="t-h3 font-semibold text-ink">
                  <Link href={`/companies/${slug}`} className="after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal">
                    {name}
                  </Link>
                </h3>
                <p className="leading-relaxed text-ink-2">{scope}</p>
              </div>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
                <ul className="flex flex-wrap gap-2" aria-label={`${name} capabilities`}>
                  {capabilities.map((c) => (
                    <li key={c} className="rounded-xs bg-surface-subtle px-2 py-1 font-mono text-[11px] tracking-[0.06em] text-ink-2 uppercase">
                      {c}
                    </li>
                  ))}
                </ul>
                <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] text-signal uppercase">
                  View company <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
