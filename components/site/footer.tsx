import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from './logo'
import { divisions } from '@/lib/content'
import { SITE } from '@/lib/site'

const columns = [
  {
    title: 'Company',
    links: [
      { href: '/', label: 'Home' },
      { href: '/about', label: 'About SAAZ' },
      { href: '/projects', label: 'Projects' },
      { href: '/clients', label: 'Clients' },
      { href: '/gallery', label: 'Gallery' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Divisions',
    links: divisions.map((d) => ({ href: `/companies/${d.slug}`, label: d.name })),
  },
]

export function Footer() {
  return (
    <footer className="theme-dark bg-canvas text-ink">
      <div className="container-saaz grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-5">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
            A group of four companies covering technology, contracting, artistic production and regional trading in Kuwait.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-4">
            <h2 className="eyebrow text-ink-muted">{col.title}</h2>
            <ul className="flex flex-col gap-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-ink-2 transition-colors hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex flex-col gap-4">
          <h2 className="eyebrow text-ink-muted">Contact</h2>
          <address className="flex flex-col gap-3 text-sm not-italic text-ink-2">
            <span className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden="true" />
              <span>
                {SITE.address.line}
                <br />
                {SITE.address.country}
              </span>
            </span>
            <a href={SITE.phone.href} className="flex items-center gap-3 font-mono tabular-nums hover:text-ink">
              <Phone className="size-4 shrink-0 text-signal" aria-hidden="true" />
              {SITE.phone.display}
            </a>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 hover:text-ink">
              <Mail className="size-4 shrink-0 text-signal" aria-hidden="true" />
              {SITE.email}
            </a>
          </address>
          <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Social media">
            {SITE.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-mono text-[11px] tracking-[0.06em] text-ink-muted uppercase transition-colors hover:text-ink">
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-hairline">
        <div className="container-saaz flex flex-col justify-between gap-2 py-6 font-mono text-[11px] tracking-[0.06em] text-ink-muted sm:flex-row">
          <p>{`© ${new Date().getFullYear()} SAAZ KUWAIT`}</p>
        </div>
      </div>
    </footer>
  )
}
