import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { companies, getCompany } from '@/lib/companies'
import { PageHero } from '@/components/site/page-hero'
import { SectionHeading } from '@/components/site/section-heading'
import { CtaBand } from '@/components/site/cta-band'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return companies.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCompany((await params).slug)
  return c ? { title: c.name, description: c.description } : {}
}

export default async function CompanyPage({ params }: Props) {
  const c = getCompany((await params).slug)
  if (!c) notFound()
  let n = 0
  const idx = () => String(++n).padStart(2, '0')

  return (
    <>
      <PageHero crumb={c.name} eyebrow={c.eyebrow} title={c.name} lead={c.intro} />

      {c.groups.map((g, i) => (
        <section key={g.title} aria-labelledby={`g-${i}`} className={`section-py ${i % 2 === 0 ? 'bg-canvas' : 'bg-surface'}`}>
          <div className="container-saaz flex flex-col gap-10">
            <SectionHeading id={`g-${i}`} index={idx()} eyebrow={g.eyebrow} title={g.title} description={g.body} />
            {g.items && (
              <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {g.items.map((it) => (
                  <li key={it.title} className="saaz-card saaz-card-interactive flex flex-col gap-3 p-7">
                    <h3 className="t-h3 font-semibold text-ink">{it.title}</h3>
                    {it.body && <p className="text-sm leading-relaxed text-ink-2">{it.body}</p>}
                  </li>
                ))}
              </ul>
            )}
            {g.chips && (
              <ul className="flex flex-wrap gap-3" aria-label={g.title}>
                {g.chips.map((chip) => (
                  <li key={chip} className="rounded-sm border border-hairline bg-surface px-3.5 py-2 text-sm text-ink-2 transition-colors hover:border-strong hover:text-ink">
                    {chip}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      {c.process && (
        <section aria-labelledby="process-title" className="theme-dark section-py bg-canvas">
          <div className="container-saaz flex flex-col gap-10">
            <SectionHeading id="process-title" index={idx()} eyebrow="Our process" title={c.process.title} />
            <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {c.process.steps.map((s, i) => (
                <li key={s.title} className="flex flex-col gap-3 border-t-2 border-hairline pt-4 first:border-signal md:first:border-signal">
                  <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="t-h3 font-semibold text-ink">{s.title}</h3>
                  {s.body && <p className="text-sm leading-relaxed text-ink-2">{s.body}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {c.why && (
        <section aria-labelledby="why-title" className="section-py bg-canvas">
          <div className="container-saaz flex flex-col gap-10">
            <SectionHeading id="why-title" index={idx()} eyebrow="Why choose us" title={c.why.title} description={c.why.body} />
            <ul className="grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
              {c.why.items.map((w) => (
                <li key={w} className="bg-surface p-6 font-medium text-ink">{w}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {c.commitment && (
        <section aria-labelledby="commit-title" className="section-py bg-surface">
          <div className="container-saaz flex max-w-3xl flex-col gap-4 border-l-2 border-crimson-500 pl-6">
            <p className="eyebrow text-signal">Our commitment</p>
            <h2 id="commit-title" className="t-h2 font-bold text-balance text-ink">{c.commitment.title}</h2>
            <p className="leading-relaxed text-ink-2">{c.commitment.body}</p>
          </div>
        </section>
      )}

      <CtaBand title={`Work with ${c.name}`} body="Share your requirement and our team will connect with you shortly." />
    </>
  )
}
