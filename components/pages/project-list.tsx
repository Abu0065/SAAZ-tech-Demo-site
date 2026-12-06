'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

export type Project = { title: string; category: string; body: string }

export function ProjectList({ projects }: { projects: Project[] }) {
  const categories = ['All Projects', ...Array.from(new Set(projects.map((p) => p.category)))]
  const [active, setActive] = useState(categories[0])
  const shown = active === categories[0] ? projects : projects.filter((p) => p.category === active)

  return (
    <div className="flex flex-col gap-8">
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={cn(
              'rounded-sm border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal',
              active === c ? 'border-signal bg-signal text-white' : 'border-hairline text-ink-2 hover:border-strong hover:text-ink',
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="font-mono text-xs tracking-[0.06em] text-ink-muted uppercase" aria-live="polite">
        Showing {shown.length} of {projects.length} projects
      </p>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.title} className="saaz-card saaz-card-interactive flex min-h-56 flex-col gap-4 p-7">
            <span className="eyebrow text-signal">{p.category}</span>
            <h3 className="t-h3 font-semibold text-ink">{p.title}</h3>
            <p className="text-sm leading-relaxed text-ink-2">{p.body}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
