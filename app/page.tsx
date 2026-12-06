import { Hero } from '@/components/home/hero'
import { ProofStrip } from '@/components/home/proof-strip'
import { Divisions } from '@/components/home/divisions'
import { Sectors } from '@/components/home/sectors'
import { Presence } from '@/components/home/presence'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <Divisions />
      <Sectors />
      <Presence />
    </>
  )
}
