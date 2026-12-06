import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export function PageHeader() {
  return (
    <section aria-labelledby="about-title" className="theme-dark blueprint-grid relative border-b-2 border-crimson-500 bg-canvas pt-19">
      <div className="container-saaz flex flex-col gap-6 py-20 lg:py-28">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-ink-muted uppercase">
            <li>
              <Link href="/" className="hover:text-ink">Home</Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" />
            </li>
            <li aria-current="page" className="text-ink">About Us</li>
          </ol>
        </nav>
        <h1 id="about-title" className="t-h1 max-w-3xl font-extrabold text-balance text-ink">
          About <span className="text-signal">SAAZ Kuwait</span>
        </h1>
        <p className="max-w-[62ch] text-lg leading-relaxed text-pretty text-ink-2">
          A trusted telecom infrastructure and technology solutions company, established in 2014.
        </p>
      </div>
    </section>
  )
}
