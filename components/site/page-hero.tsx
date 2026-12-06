import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export function PageHero({ crumb, eyebrow, title, lead }: { crumb: string; eyebrow?: string; title: string; lead?: string }) {
  return (
    <section aria-labelledby="page-title" className="theme-dark blueprint-grid relative border-b-2 border-crimson-500 bg-canvas pt-19">
      <div className="container-saaz flex flex-col gap-6 py-20 lg:py-28">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-ink-muted uppercase">
            <li><Link href="/" className="hover:text-ink">Home</Link></li>
            <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
            <li aria-current="page" className="text-ink">{crumb}</li>
          </ol>
        </nav>
        {eyebrow && <p className="eyebrow text-signal">{eyebrow}</p>}
        <h1 id="page-title" className="t-h1 max-w-4xl font-extrabold text-balance text-ink">{title}</h1>
        {lead && <p className="max-w-[65ch] text-lg leading-relaxed text-pretty text-ink-2">{lead}</p>}
      </div>
    </section>
  )
}
