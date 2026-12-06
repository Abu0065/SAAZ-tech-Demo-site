export function StatStrip({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <section aria-label="Key figures" className="theme-dark border-y border-hairline bg-surface">
      <dl className="container-saaz grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse gap-2 border-hairline py-7 pr-4 not-last:border-b lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0">
            <dt className="text-sm text-ink-2">{s.label}</dt>
            <dd className="font-mono text-2xl font-semibold tracking-tight text-ink tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
