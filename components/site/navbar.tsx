'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { InquiryButton } from './inquiry-modal'
import { Logo } from './logo'
import { cn } from '@/lib/utils'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/#divisions', label: 'Companies' },
  { href: '/projects', label: 'Projects' },
  { href: '/clients', label: 'Clients' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
]

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [pathname])

  return (
    <header
      className={cn(
        'theme-dark fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ease-precision',
        scrolled || menuOpen
          ? 'border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-[16px] backdrop-saturate-[1.8]'
          : 'border-transparent bg-transparent',
      )}
    >
      <nav aria-label="Primary" className="container-saaz flex h-19 items-center justify-between gap-6">
        <Link href="/" aria-label="SAAZ Kuwait home" className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const active = l.href === pathname
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative rounded-sm px-3.5 py-2 text-sm font-medium transition-colors',
                    active ? 'text-ink' : 'text-ink-2/80 hover:text-ink',
                  )}
                >
                  {l.label}
                  {active && <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 bg-signal" aria-hidden="true" />}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-4">
          <span className="hidden items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-ink-muted xl:flex">
            <span className="size-1.5 rounded-full bg-status-operational" aria-hidden="true" />
            {'KWI • 29.37°N'}
          </span>
          <InquiryButton className="saaz-btn saaz-btn-primary saaz-btn-sm hidden sm:inline-flex">
            Capability Brief
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </InquiryButton>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="rounded-sm p-2 text-ink hover:bg-surface-subtle lg:hidden"
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="container-saaz border-t border-hairline pb-6 lg:hidden">
          <ul className="flex flex-col py-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="block border-b border-hairline py-3.5 text-base font-medium text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <InquiryButton onOpen={() => setMenuOpen(false)} className="saaz-btn saaz-btn-primary mt-4 w-full">
            Request a Capability Brief
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </InquiryButton>
        </div>
      )}
    </header>
  )
}
