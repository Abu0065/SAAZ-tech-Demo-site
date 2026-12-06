import { SectionHeading } from '@/components/site/section-heading'

export function ManagementMessage() {
  return (
    <section id="management" aria-labelledby="mgmt-title" className="section-py bg-surface">
      <div className="container-saaz grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="mgmt-title" index="02" eyebrow="Management" title="Words from the management" />
        </div>
        <div className="flex max-w-[65ch] flex-col gap-5 border-l-2 border-crimson-500 pl-6 leading-relaxed text-ink-2 lg:col-span-7">
          <p>
            Everywhere and in everything, everyone strives for uniqueness. The astounding global demand for customization
            and packaged offerings for a variety of services directed SAAZ to provide concurrent services in various
            segments of Engineering, Telecommunications, Civil, Electrical, Security and Surveillance, Human resources,
            Transportation facilities and Event Management industries.
          </p>
          <p>
            Our prominently proficient technical teams and executives provide assurance of high standards and excellence of
            work. There is no compromise for quality. Our organisations, partners, employees and all our stakeholders are
            one family, believing in joint collaboration to strive, relentlessly, for the purpose of our customer
            preference.
          </p>
          <p>
            A sincere thanks to our customers for their confidence in us. It has been a remarkable journey. We are
            committed to see you satisfied.
          </p>
          <p className="border-t border-hairline pt-5">
            <span className="block font-heading font-semibold text-ink">Dr. Shabbir Qamar</span>
            <span className="eyebrow text-ink-muted">Founder &amp; Managing Director, SAAZ Group of Companies</span>
          </p>
        </div>
      </div>
    </section>
  )
}
