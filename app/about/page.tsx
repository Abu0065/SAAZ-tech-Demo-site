import type { Metadata } from 'next'
import { PageHeader } from '@/components/about/page-header'
import { CompanyStory } from '@/components/about/company-story'
import { ManagementMessage } from '@/components/about/management-message'
import { MissionVision } from '@/components/about/mission-vision'
import { WhyChoose } from '@/components/about/why-choose'
import { CoreExpertise } from '@/components/about/core-expertise'
import { Industries } from '@/components/about/industries'
import { Partners } from '@/components/about/partners'
import { StatStrip } from '@/components/site/stat-strip'
import { PartnerCta } from '@/components/about/partner-cta'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'SAAZ Kuwait is a telecom infrastructure and technology solutions company, established in 2014, delivering network rollout, managed services, civil and electro-mechanical works, security systems and enterprise solutions across Kuwait.',
}

export default function AboutPage() {
  return (
    <>
      <PageHeader />
      <StatStrip
        stats={[
          { value: '2014', label: 'Established' },
          { value: '12+', label: 'Years of experience' },
          { value: '15000+', label: 'Telecom installations experience' },
          { value: '24/7', label: 'Support approach' },
        ]}
      />
      <CompanyStory />
      <ManagementMessage />
      <MissionVision />
      <WhyChoose />
      <CoreExpertise />
      <Industries />
      <Partners />
      <PartnerCta />
    </>
  )
}
