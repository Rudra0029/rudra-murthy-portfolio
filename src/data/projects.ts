export interface Project {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: string;
  role: string;
  company?: string;
  timeline: string;
  tools: string[];
  summary: string;
  overview: string;
  problem: string;
  contributions: string[];
  coverImage: string;
  caseStudyUrl: string;
  accentColor: string;
  ctaBg: string;
  ctaHover: string;
  ctaText: string;
  badgeBorder: string;
  badgeText: string;
  badgeBg: string;
  highlights: { label: string; value: string; desc: string }[];
}

export const PROJECTS: Project[] = [
  {
    id: 'docufindr',
    number: '01',
    title: 'DocuFindr — AI-Assisted Pre-Denial Validation Platform',
    shortTitle: 'DocuFindr',
    tagline: 'Designing an AI-assisted pre-denial validation and healthcare automation platform for providers.',
    category: 'Healthcare SaaS / Web Product Design / AI-Assisted Design',
    role: 'UI/UX Designer',
    company: '10Decoders',
    timeline: 'Product Design & AI Workflow',
    tools: ['Figma', 'Replit AI', 'ChatGPT', 'Midjourney', 'Information Architecture'],
    summary:
      'DocuFindr is a cloud-based automation ecosystem designed to bridge the gap between healthcare providers and complex administrative requirements. It simplifies document management, prior authorizations, and data validation to ensure patients receive care faster.',
    overview:
      'Healthcare providers face severe administrative friction across document intake, prior authorizations, and insurance verification. DocuFindr streamlines these high-friction processes with tailored workflows for DME Suppliers, Specialty Clinics, and Facility Operations.',
    problem:
      'Users struggled to understand the immediate value proposition under dense industry jargon. Workflows like Prior Authorization were overly complex, and the legacy architecture failed to segment the differing needs of DME Suppliers versus Specialty Clinics.',
    contributions: [
      'Enhanced the Home Page experience and clarified the core value proposition',
      'Designed audience-specific workflow templates tailored for DME Suppliers and Specialty Clinics',
      'Transformed complex healthcare workflows (Prior Authorization, intake) into clear, scannable experiences',
      'Restructured homepage Information Architecture into an 8-stage strategic conversion flow',
      'Utilized an AI-assisted design workflow (Foundation → Exploration → Decisions → Iteration → Replit AI)',
      'Developed responsive, scalable frontend prototypes in Replit AI'
    ],
    coverImage: '/images/projects/docufindr/docufindr_hero_mockup.webp',
    caseStudyUrl: '/case-study/docufindr',
    accentColor: '#2563EB',
    ctaBg: '#2563EB',
    ctaHover: 'hover:bg-[#1d4ed8]',
    ctaText: 'text-white',
    badgeBorder: 'border-[#2563EB]/40',
    badgeText: 'text-[#60a5fa]',
    badgeBg: 'bg-[#2563EB]/10',
    highlights: [
      {
        label: 'Target Audiences',
        value: 'DME Suppliers & Clinics',
        desc: 'Bifurcated pathways tailored to distinct operational pain points'
      },
      {
        label: 'IA Hierarchy',
        value: '8-Stage Conversion',
        desc: 'Restructured conversion funnel from Hero to targeted CTAs'
      },
      {
        label: 'Design Workflow',
        value: 'Figma & Replit AI',
        desc: 'Accelerated ideation and responsive prototyping'
      }
    ]
  },
  {
    id: 'trippo',
    number: '02',
    title: 'Trippo — Trip Planning Application',
    shortTitle: 'Trippo',
    tagline: 'A smart, user-centric trip planning app combining AI itinerary generation with interactive travel maps.',
    category: 'Mobile App / UX Research / UI Design',
    role: 'UI/UX Designer & UX Researcher',
    timeline: 'End-to-End Product Design Case Study',
    tools: ['Figma', 'User Research', 'Surveys & Interviews', 'Wireframing', 'Poppins Design System'],
    summary:
      'Trippo is a mobile travel companion designed to merge AI-powered planning with an interactive travel map, enabling users to effortlessly discover, organize, and navigate their journeys in one unified app.',
    overview:
      'Modern travel planning is fragmented across multiple apps, messy screenshots, lost confirmation emails, and rigid schedules. Trippo solves this with personalized AI itineraries, visual journey maps, transparent pricing, and a centralized booking vault.',
    problem:
      'User research identified that 75% of travelers struggle with poor trip management and scattered information, while 60% face confusing navigation. Travelers needed an intuitive platform that balances AI speed with complete user control.',
    contributions: [
      'Conducted user surveys and in-depth interviews with frequent travelers and business owners',
      'Conducted benchmarking against 5 key competitors across offline access, AI, and booking features',
      'Developed dual user personas (Santhosh - Food Business, Karan - 3D Designer) and empathy maps',
      'Constructed complete user flows and mid-fidelity wireframe architectures',
      'Designed 12+ high-fidelity mobile application screens using the Poppins design system',
      'Crafted core experiences: Home, Search, Journey Map, Favorites, My Trips, Booking, and AI Planner'
    ],
    coverImage: '/images/projects/trippo/trippo_screen_home.webp',
    caseStudyUrl: '/case-study/trippo',
    accentColor: '#2860A8',
    ctaBg: '#2860A8',
    ctaHover: 'hover:bg-[#1e4d88]',
    ctaText: 'text-white',
    badgeBorder: 'border-[#2860A8]/50',
    badgeText: 'text-[#51a2ff]',
    badgeBg: 'bg-[#2860A8]/15',
    highlights: [
      {
        label: 'Application Scope',
        value: '12+ App Screens',
        desc: 'Complete mobile journey from onboarding to AI map navigation'
      },
      {
        label: 'Research Depth',
        value: '5 Competitors',
        desc: 'Benchmarked offline storage, AI, and itinerary flexibility'
      },
      {
        label: 'Design Language',
        value: 'Poppins System',
        desc: 'Approachable geometric typography with #2860A8 brand identity'
      }
    ]
  },
  {
    id: 'healytics',
    number: '03',
    title: 'Healytics — Medical Dashboard',
    shortTitle: 'Healytics',
    tagline: 'A clean, data-focused hospital management dashboard to monitor critical metrics in real time.',
    category: 'Healthcare Dashboard / Web UI Design',
    role: 'UI/UX Designer',
    timeline: 'Dashboard UI Concept & Design System',
    tools: ['Figma', 'Poppins Design System', 'Information Hierarchy', 'Data Visualization'],
    summary:
      'Healytics is a hospital management dashboard concept designed to help doctors, administrators, and staff monitor key healthcare metrics, appointments, and patient statistics in one cohesive view.',
    overview:
      'Hospital staff frequently face difficulty managing patient details, appointments, and laboratory reports across fragmented, disconnected legacy systems. Healytics centralizes daily hospital operations into an intuitive, glanceable interface.',
    problem:
      'Healthcare professionals work in high-cognitive-load environments. When critical patient trends, appointment queues, and doctor schedules are scattered across disparate tools, administrative delays and cognitive burnout escalate.',
    contributions: [
      'Designed a clean, data-focused desktop web dashboard to streamline scheduling and patient tracking',
      'Created glanceable metric cards (Total Patients, Appointments, On-duty Doctors) with status indicators',
      'Designed monthly and weekly patient statistics bar visualizations comparing In-Patient and Out-Patient flows',
      'Built an organized appointment queue with patient avatars, appointment types, and time slots',
      'Established a comprehensive style guide with Poppins typography and a functional color system (#2563EB primary blue, #4B9B6E green, #CD5C5C red alert, #6F6F6F neutral)'
    ],
    coverImage: '/images/projects/healytics/healytics_showcase_cover.webp',
    caseStudyUrl: '/case-study/healytics',
    accentColor: '#2563EB',
    ctaBg: '#2563EB',
    ctaHover: 'hover:bg-[#1d4ed8]',
    ctaText: 'text-white',
    badgeBorder: 'border-[#2563EB]/50',
    badgeText: 'text-[#60a5fa]',
    badgeBg: 'bg-[#2563EB]/15',
    highlights: [
      {
        label: 'Interface Format',
        value: 'Web Dashboard',
        desc: 'Glanceable monitoring for doctors, admins, and staff'
      },
      {
        label: 'Visual System',
        value: 'Poppins & Blue',
        desc: '#2563EB primary with green, red, and neutral indicators'
      },
      {
        label: 'Design Focus',
        value: 'Data Hierarchy',
        desc: 'Streamlining appointments, patient trends, and daily schedules'
      }
    ]
  }
];
