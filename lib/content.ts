import { Building2, Clapperboard, RadioTower, Truck, type LucideIcon } from 'lucide-react'

export type Division = {
  icon: LucideIcon
  name: string
  slug: string
  discipline: string
  scope: string
  capabilities: string[]
}

export const divisions: Division[] = [
  {
    icon: RadioTower,
    name: 'SAAZ Technologies',
    slug: 'saaz-technologies',
    discipline: 'Telecom infrastructure & technology',
    scope: 'Telecom network rollout, BTS installation, managed services and O&M, plus IT support and enterprise technology solutions.',
    capabilities: ['Rollout', 'BTS', 'O&M', 'IT support'],
  },
  {
    icon: Building2,
    name: 'SAAZ Contracting Co',
    slug: 'saaz-contracting-co',
    discipline: 'Civil & electro-mechanical contracting',
    scope: 'Contracting for telecom infrastructure, site work, installation, civil support and project execution.',
    capabilities: ['Site work', 'Civil', 'Installation'],
  },
  {
    icon: Clapperboard,
    name: 'SAAZ Artistic Production Co',
    slug: 'saaz-artistic-production-co',
    discipline: 'Event management & artistic production',
    scope: 'Event management and artistic production: corporate events, concerts and artist management, cultural events and exhibitions.',
    capabilities: ['Events', 'Concerts', 'Exhibitions'],
  },
  {
    icon: Truck,
    name: 'SAAZ Regional General Trading Co',
    slug: 'saaz-regional-trading-co',
    discipline: 'General trading & procurement',
    scope: 'Sourcing, procurement and supply of textiles, machinery, raw materials and industrial supplies.',
    capabilities: ['Textiles', 'Machinery', 'Raw materials'],
  },
]
