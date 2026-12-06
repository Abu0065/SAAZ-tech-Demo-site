const facts = [
  { label: '4', caption: 'Group companies' },
  { label: '12+', caption: 'Years of experience' },
  { label: '15000+', caption: 'Telecom installations experience' },
  { label: '24/7', caption: 'Support approach' },
]

export function ProofStrip() {
  return (
    <section aria-labelledby="proof-title" className="theme-dark border-y border-hairline bg-surface">
      <h2 id="proof-title" className="sr-only">
        SAAZ Kuwait at a glance
      </h2>
      <ul className="container-saaz grid grid-cols-2 lg:grid-cols-4">
        {facts.map((f) => (
          <li key={f.caption} className="flex flex-col gap-2 border-hairline py-7 pr-4 not-last:border-b lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0">
            <span className="font-mono text-xl font-semibold tracking-tight text-ink tabular-nums">{f.label}</span>
            <span className="text-sm text-ink-2">{f.caption}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
