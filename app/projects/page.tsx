import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { SectionHeading } from '@/components/site/section-heading'
import { StatStrip } from '@/components/site/stat-strip'
import { CtaBand } from '@/components/site/cta-band'
import { ProjectList, type Project } from '@/components/pages/project-list'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'SAAZ Kuwait project capabilities across telecom network rollout, BTS installation, transmission, O&M, managed services and technical support.',
}

const projects: Project[] = [
  { category: 'Telecom Infrastructure', title: 'Telecom Network Rollout Project', body: 'Site planning, survey, network rollout, infrastructure development, quality checks, and support.' },
  { category: 'BTS Installation', title: 'BTS Installation & Commissioning', body: 'BTS setup, cabling, grounding, software loading, integration, testing, and commissioning support.' },
  { category: 'Transmission', title: 'Transmission Implementation Project', body: 'Microwave installation, link commissioning, antenna alignment, integration, and testing support.' },
  { category: 'O&M Support', title: 'Operations & Maintenance Support', body: 'Preventive maintenance, corrective support, network monitoring, AMC support, and field service.' },
  { category: 'Managed Services', title: 'Managed Network Services', body: 'Day-to-day network operations, performance monitoring, field coordination, reporting, and support.' },
  { category: 'Technical Support', title: 'Technical Field Support Project', body: 'Engineers, technicians, riggers, supervisors, RF teams, NOC support, and field operations.' },
  { category: 'Telecom Infrastructure', title: 'Infrastructure Development Project', body: 'Foundation, site preparation, cable routing, tower support, power systems, and site readiness.' },
  { category: 'Transmission', title: 'Microwave Link Integration', body: 'MW antenna setup, link alignment, indoor/outdoor unit installation, commissioning, and integration.' },
  { category: 'BTS Installation', title: 'BTS Integration Support', body: 'Base station controller integration, alarm testing, software checks, test calls, and optimization support.' },
  { category: 'O&M Support', title: 'AMC & Preventive Maintenance', body: 'Preventive checks, corrective maintenance, equipment support, fault resolution, and site assistance.' },
  { category: 'Managed Services', title: 'Network Monitoring Support', body: 'Fault monitoring, performance monitoring, reports, recommendations, and field team coordination.' },
  { category: 'Technical Support', title: 'Site Supervision & Field Support', body: 'Project managers, team leaders, supervisors, riggers, technicians, and telecom field support teams.' },
]

const capabilities = [
  'Site planning, survey and technical design',
  'BTS installation, commissioning and integration',
  'Transmission implementation and acceptance testing',
  'Operations, maintenance and managed service support',
]

const workflow = [
  { t: 'Project Planning', b: 'Requirement study, scope definition, resource planning, risk analysis, and execution strategy.' },
  { t: 'Site Survey & Design', b: 'Site inspection, technical documentation, drawings, layout planning, and deployment preparation.' },
  { t: 'Infrastructure Development', b: 'Civil, electrical, foundation, power, cabling, equipment arrangement, and site readiness work.' },
  { t: 'Installation & Integration', b: 'BTS, microwave, transmission equipment installation, commissioning, integration, and validation.' },
  { t: 'Testing & Support', b: 'Acceptance testing, quality checks, punch point closure, operations, maintenance, and support.' },
]

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumb="Projects"
        eyebrow="Our projects"
        title="Telecom infrastructure project portfolio"
        lead="Project capabilities across telecom network infrastructure rollout, BTS installation, transmission implementation, operations and maintenance, managed services, and technical support."
      />
      <StatStrip
        stats={[
          { value: '10+', label: 'Years experience' },
          { value: '15000+', label: 'Telecom installations experience' },
          { value: '2+', label: 'Countries served' },
          { value: '24/7', label: 'Support approach' },
        ]}
      />
      <section aria-labelledby="cap-title" className="section-py bg-canvas">
        <div className="container-saaz grid gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            id="cap-title"
            index="01"
            eyebrow="Project capabilities"
            title="Reliable execution from planning to support"
            description="Our project approach is built around quality, safety, coordination, and timely delivery, from site survey and technical documentation to installation, integration, testing, and maintenance."
          />
          <ul className="flex flex-col self-center border-t border-hairline">
            {capabilities.map((c) => (
              <li key={c} className="border-b border-hairline py-4 text-ink">{c}</li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="areas-title" className="section-py bg-surface">
        <div className="container-saaz flex flex-col gap-10">
          <SectionHeading id="areas-title" index="02" eyebrow="Project areas" title="Types of projects we support" description="Telecom and infrastructure project capabilities designed for operators, enterprises, and technology partners." />
          <ProjectList projects={projects} />
        </div>
      </section>
      <section aria-labelledby="wf-title" className="theme-dark section-py bg-canvas">
        <div className="container-saaz flex flex-col gap-10">
          <SectionHeading id="wf-title" index="03" eyebrow="Workflow" title="Our project implementation process" description="A structured workflow to maintain quality, reduce risk, and deliver smooth project execution." />
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {workflow.map((w, i) => (
              <li key={w.t} className="flex flex-col gap-3 border-t-2 border-hairline pt-4 first:border-signal">
                <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-heading font-semibold text-ink">{w.t}</h3>
                <p className="text-sm leading-relaxed text-ink-2">{w.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand title="Need reliable telecom project support?" body="Partner with SAAZ Kuwait for telecom network rollout, BTS installation, transmission implementation, operations support, managed services, and technical project execution." />
    </>
  )
}
