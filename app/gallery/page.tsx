import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { gallery } from '@/lib/media'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos of SAAZ Kuwait telecom infrastructure, tower, BTS, fibre and data centre work.',
}

export default function GalleryPage() {
  return (
    <>
      <PageHero crumb="Gallery" eyebrow="Gallery" title="Telecom and infrastructure work in pictures" />
      <section aria-label="Photo gallery" className="section-py bg-canvas">
        <div className="container-saaz">
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {gallery.map((img) => (
              <li key={img.src} className="saaz-card saaz-card-interactive aspect-[4/3] bg-surface-subtle">
                <a href={img.src} target="_blank" rel="noopener noreferrer" className="block size-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-signal">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt={img.alt} width={640} height={480} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-300 ease-precision hover:scale-105" />
                  <span className="sr-only"> (opens full image in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
