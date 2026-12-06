import { cn } from '@/lib/utils'

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
  id,
  className,
}: {
  index?: string
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  id?: string
  className?: string
}) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-4', align === 'center' && 'mx-auto items-center text-center', className)}>
      <p className="eyebrow text-signal">
        {index && <span className="text-ink-muted">{`${index} // `}</span>}
        {eyebrow}
      </p>
      <h2 id={id} className="t-h2 font-bold text-balance text-ink">
        {title}
      </h2>
      {description && <p className="max-w-[65ch] leading-relaxed text-pretty text-ink-2">{description}</p>}
    </div>
  )
}
