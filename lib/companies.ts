export type Item = { title: string; body?: string }
export type Group = { eyebrow: string; title: string; body?: string; items?: Item[]; chips?: string[] }
export type Company = {
  slug: string
  name: string
  eyebrow: string
  intro: string
  description: string
  groups: Group[]
  process?: { title: string; steps: Item[] }
  why?: { title: string; body?: string; items: string[] }
  commitment?: { title: string; body: string }
}

const t = (...titles: string[]): Item[] => titles.map((title) => ({ title }))

export const companies: Company[] = [
  {
    slug: 'saaz-technologies',
    name: 'SAAZ Technologies',
    eyebrow: 'Telecom Infrastructure & Technology Solutions',
    description:
      'Telecom network rollout, turnkey solutions, operations and maintenance, managed services, technical support and implementation in Kuwait.',
    intro:
      'SAAZ Kuwait delivers reliable telecom network infrastructure rollout, turnkey telecom solutions, operations & maintenance, managed services, technical support, and telecom implementation solutions.',
    groups: [
      {
        eyebrow: 'Our services',
        title: 'Telecom infrastructure and technology services',
        items: [
          { title: 'Telecom Network Infrastructure Rollout', body: 'Site planning, survey, design, infrastructure development, BTS activities, transmission implementation, quality control, logistics, and O&M support.' },
          { title: 'Full Turnkey Telecom Solutions', body: 'Complete design, construction, implementation, project planning, and management services for telecommunication network deployment.' },
          { title: 'Operations & Maintenance', body: 'Annual maintenance contracts, preventive maintenance, corrective maintenance, fault resolution, network monitoring, and warranty support.' },
          { title: 'Managed Services', body: 'Day-to-day network operations, RAN, transmission, IP, IP/MPLS, data center equipment, ICT infrastructure, reporting, and technical support.' },
          { title: 'Technical Support Services', body: 'Qualified engineers, supervisors, riggers, technicians, RF engineering, site supervision, optical rollouts, NOC operations, and project support.' },
          { title: 'Telecom Implementation Solutions', body: 'Base station installation, commissioning, integration, RF/MW surveys, antenna installation, microwave links, and fixed transmission equipment support.' },
        ],
      },
    ],
    process: {
      title: 'How we deliver telecom projects',
      steps: [
        { title: 'Planning & Survey', body: 'Requirement study, site survey, planning, and project documentation.' },
        { title: 'Design & Development', body: 'Technical design, infrastructure development, civil and electrical coordination.' },
        { title: 'Installation & Integration', body: 'BTS, microwave, transmission equipment installation, commissioning, and integration.' },
        { title: 'Support & Maintenance', body: 'Testing, quality checks, O&M, AMC, monitoring, and long-term technical support.' },
      ],
    },
  },
  {
    slug: 'saaz-contracting-co',
    name: 'SAAZ Contracting Co',
    eyebrow: 'Contracting & Infrastructure',
    description: 'Professional contracting solutions focused on quality, precision and project excellence.',
    intro:
      'Professional contracting solutions focused on quality, precision and project excellence, covering telecom infrastructure, site work, installation, civil support, and project execution.',
    groups: [
      {
        eyebrow: 'Scope',
        title: 'Contracting capabilities',
        items: [
          { title: 'Infrastructure development', body: 'Foundation, site preparation, cable routing, tower support, power systems, and site readiness.' },
          { title: 'Civil & electro-mechanical works', body: 'Civil support and electro-mechanical installation for infrastructure projects.' },
          { title: 'Installation', body: 'Equipment installation, integration, and commissioning support.' },
          { title: 'Project execution', body: 'Planned coordination from site survey and documentation through to testing and handover.' },
        ],
      },
    ],
  },
  {
    slug: 'saaz-artistic-production-co',
    name: 'SAAZ Artistic Production Co',
    eyebrow: 'Artistic Production & Event Management',
    description:
      'A premier event management and artistic production company in Kuwait: corporate events, concerts, cultural programs and exhibitions.',
    intro:
      'SAAZ Artistic Production Co. is a premier event management and artistic production company in Kuwait, dedicated to creating memorable experiences through world-class entertainment, corporate events, cultural programs, exhibitions, and live productions. With more than a decade of industry experience, we are a trusted name in event planning, artist management, and large-scale event execution.',
    groups: [
      {
        eyebrow: 'Corporate events',
        title: 'Professional corporate event management',
        body: 'Planning, management, and execution of professional corporate events, from venue selection and stage design to audiovisual production, guest management, branding, and event coordination.',
        chips: ['Corporate Conferences & Seminars', 'Product Launches & Brand Activations', 'Annual Company Gatherings', 'Award Ceremonies & Recognition Programs', 'Gala Dinners & Executive Events', 'Business Networking Events', 'Trade & Industry Forums', 'Team-Building Programs', 'Press Conferences & Media Events', 'Government & Institutional Events', 'VIP Hospitality & Protocol Management'],
      },
      {
        eyebrow: 'Concerts & artists',
        title: 'High-profile concerts and artist management',
        body: 'Organization and production of high-profile concerts featuring renowned artists from the Indian and Pakistani entertainment industries, brought to Kuwait for more than a decade.',
        chips: ['Artist Booking & Management', 'International Artist Coordination', 'Concert Planning & Production', 'Stage Design & Setup', 'Professional Sound & Lighting', 'Venue Management', 'Ticketing & Audience Management', 'Marketing & Promotional Campaigns', 'Sponsorship Acquisition & Management', 'Security & Crowd Management', 'VIP & Meet & Greet Arrangements'],
      },
      {
        eyebrow: 'Cultural events',
        title: 'Promoting heritage, diversity and community engagement',
        body: 'Professionally organized cultural events and celebrations, in close work with community organizations, cultural associations, embassies, sponsors, and corporate partners.',
        chips: ['National Day Celebrations', 'Community Festivals', 'Cultural Heritage Programs', 'Traditional Music & Dance Performances', 'Literary & Artistic Gatherings', 'Educational & Awareness Events', 'Youth & Community Engagement Programs', 'Family Entertainment Events', 'Cultural Exchange Programs', 'Public Celebrations & Festivities'],
      },
      {
        eyebrow: 'Exhibitions & trade shows',
        title: 'Complete exhibition management solutions',
        body: 'Exhibition and trade show management for businesses, organizations, government entities, and industry associations.',
        chips: ['Exhibition Planning & Management', 'Trade Show Organization', 'Industry-Specific Expos', 'Product Showcase Events', 'Business & Networking Exhibitions', 'Consumer Exhibitions', 'Educational Exhibitions', 'Cultural & Heritage Exhibitions', 'Government & Institutional Exhibitions', 'Exhibition Booth Design & Construction'],
      },
      {
        eyebrow: 'Turnkey exhibitions',
        title: 'From concept to on-site operations',
        body: 'Turnkey exhibition solutions covering concept development through on-site operational support.',
        chips: ['Concept Development', 'Venue Sourcing & Management', 'Floor Planning & Layout Design', 'Custom Booth Fabrication', 'Branding & Signage', 'Audio-Visual Integration', 'Registration & Visitor Management', 'Marketing & Sponsorship', 'On-Site Operational Support'],
      },
    ],
    why: {
      title: 'Why SAAZ Artistic Production Co.',
      body: 'Creativity, operational excellence, professional project planning, and strong entertainment industry connections to deliver impactful events of any scale.',
      items: ['More than a decade of experience', 'Successful event track record', 'Concerts, exhibitions & corporate expertise', 'Strong artist & industry network', 'Complete event production solutions', 'Professional planning & execution', 'Quality, safety & customer satisfaction', 'Events of any scale'],
    },
    commitment: {
      title: 'Transforming ideas into extraordinary experiences',
      body: 'Whether organizing a prestigious corporate event, producing a large-scale concert, managing a cultural celebration, or delivering a world-class exhibition, our mission is to exceed expectations through creativity, professionalism, and flawless execution. We continue to be a trusted partner for organizations, sponsors, communities, and audiences across Kuwait.',
    },
  },
  {
    slug: 'saaz-regional-trading-co',
    name: 'SAAZ Regional General Trading Co',
    eyebrow: 'General Trading',
    description:
      'Sourcing, procurement and supply of textiles, machinery, raw materials and industrial supplies for businesses in Kuwait.',
    intro:
      'SAAZ Regional General Trading Co. is a trusted trading company in Kuwait, providing comprehensive sourcing, procurement, and supply solutions across multiple industries. Through a strong international network of manufacturers and suppliers, we deliver high-quality products tailored to client requirements, with competitive pricing and dependable delivery schedules.',
    groups: [
      {
        eyebrow: 'Textile trading',
        title: 'Premium textile sourcing from Pakistan and India',
        body: 'Import and supply of a wide range of textile products from leading manufacturers in Pakistan and India that meet international quality standards.',
        chips: ['Institutional Textiles For Hospitals', 'Hotel Textile Solutions', 'Educational Institution Textiles', 'Labor Accommodation Textiles', 'Corporate Facility Textiles', 'Commercial & Retail Textiles', 'Uniform Fabrics', 'Workwear Materials', 'Hospitality & Hotel Linens', 'Bedding Textiles', 'Furnishing Textiles', 'Industrial Textile Products', 'Customized Textile Sourcing'],
      },
      {
        eyebrow: 'Machinery import & supply',
        title: 'Machinery and industrial equipment from global markets',
        body: 'Import and supply of machinery and industrial equipment for industrial, commercial, manufacturing, or infrastructure projects, sourced to each client’s operational and technical requirements.',
        chips: ['Germany', 'United States', 'Japan', 'China', 'Italy', 'South Korea', 'Turkey', 'India'],
      },
      {
        eyebrow: 'Raw materials & industrial supplies',
        title: 'Customized procurement for industrial requirements',
        body: 'Procurement and import of raw materials and industrial supplies from international markets, matched to exact specifications for ongoing operations and specialized projects.',
      },
    ],
    process: {
      title: 'How we deliver reliable sourcing solutions',
      steps: [
        { title: 'Requirement Study' },
        { title: 'Supplier Sourcing' },
        { title: 'Quality & Pricing' },
        { title: 'Procurement & Delivery' },
      ],
    },
    why: {
      title: 'Why SAAZ Regional General Trading Co.',
      items: ['Established reputation in Kuwait', 'Trusted supplier to leading organizations', 'Strong international sourcing network', 'Quality-focused procurement', 'Competitive pricing & reliable delivery', 'Customized client solutions', 'Long-term business partnerships'],
    },
    commitment: {
      title: 'Delivering value through dependable sourcing',
      body: 'Our goal is to support the growth and success of our clients by providing efficient trading and procurement solutions backed by years of experience and trusted industry relationships.',
    },
  },
]

export const getCompany = (slug: string) => companies.find((c) => c.slug === slug)
