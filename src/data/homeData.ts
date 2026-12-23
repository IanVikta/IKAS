import eventImage from '@/assets/images/event.jpg';
import facilityImage from '@/assets/images/facility.jpg';
import ikasCorporateImage from '@/assets/images/ikas-corporate.jpg';
import ikasHomeImage from '@/assets/images/IKAS HOME.JPG';

export interface HomeServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  to: string;
  imageSlot: {
    category: string;
    label: string;
    alt: string;
    src?: string;
  };
}

export interface WhyChooseItem {
  icon: 'users' | 'clock' | 'sliders' | 'shieldCheck' | 'layers' | 'heartHandshake';
  title: string;
  description: string;
}

export interface ProcessStage {
  number: string;
  title: string;
  description: string;
}

export const homeData = {
  hero: {
    eyebrow: 'IKAS Integrated Facility Solutions Ltd · Uganda',
    headline: 'CLEAN SPACES. EXCEPTIONAL SERVICE.',
    supportingHeadline: 'Professional Facility Solutions and Exceptional Event Experiences.',
    supportingParagraph:
      'From professional cleaning and hygiene to complete event planning and facility support, IKAS delivers dependable solutions that make every environment better.',
    primaryCta: { label: 'Explore Our Services', to: '/services' },
    secondaryCta: { label: 'Request a Quote', to: '/contact' },
    serviceScope: [
      'Residential Cleaning',
      'Corporate Facilities',
      'Event Management',
      'Facility Support',
    ],
    imageSlot: {
      category: 'Hero Photography · 01',
      label:
        'Uniformed IKAS facility & cleaning professionals delivering service inside a pristine modern commercial or residential environment in Uganda',
      alt: 'IKAS Integrated Facility Solutions team in branded black and magenta uniforms preparing cleaning solutions on site',
    },
  },

  intro: {
    eyebrow: 'Who We Are',
    heading: 'MORE THAN CLEANING. COMPLETE ENVIRONMENT SOLUTIONS.',
    paragraphs: [
      'IKAS Integrated Facility Solutions Ltd is a professional facility-services and events-management company serving residential, corporate, commercial, institutional and private clients across Uganda.',
      'We combine well-trained personnel, appropriate equipment, quality products, effective planning and structured service systems to deliver clean, organised, safe and memorable environments—from one-time assignments and private occasions to recurring corporate contracts.',
    ],
    highlights: [
      'Trained & uniformed personnel',
      'Structured Standard Operating Procedures',
      'One-time & recurring service contracts',
      'Residential, corporate & event capability',
    ],
    cta: { label: 'About IKAS', to: '/about' },
    imageSlot: {
      category: 'Company Introduction · 02',
      label:
        'Editorial architectural view of an immaculate modern office reception or contemporary Kampala residence reflecting IKAS standards',
      alt: 'IKAS team member caring for large glass windows inside a modern residence',
    },
  },

  services: {
    eyebrow: 'Our Services',
    heading: 'INTEGRATED SOLUTIONS. PROFESSIONAL DELIVERY.',
    description:
      'Four cohesive service divisions structured to support homes, businesses, institutions and memorable occasions under one dependable partner.',
    items: [
      {
        id: 'ikas-home',
        number: '01',
        title: 'IKAS HOME',
        subtitle: 'Residential Cleaning & Facility Support',
        description:
          'Professional cleaning, deep sanitation, upholstery care and household facility support for homes, apartments and private residences—available one-time, weekly, biweekly or monthly.',
        to: '/services#ikas-home',
        imageSlot: {
          category: 'IKAS Home · 03',
          label: 'Bright, spotless modern living room and kitchen interior in a residential home',
          alt: 'IKAS Home team member cleaning residential living room upholstery',
          src: ikasHomeImage,
        },
      },
      {
        id: 'ikas-corporate',
        number: '02',
        title: 'IKAS CORPORATE',
        subtitle: 'Commercial & Institutional Facility Services',
        description:
          'Dependable cleaning and hygiene contracts for offices, schools, clinics, hotels, retail outlets, apartment buildings and institutions—tailored daily, weekly, monthly or long-term.',
        to: '/services#ikas-corporate',
        imageSlot: {
          category: 'IKAS Corporate · 04',
          label: 'Clean, well-maintained corporate office workspace and boardroom environment',
          alt: 'IKAS Corporate team member in branded uniform cleaning office lounge furniture',
          src: ikasCorporateImage,
        },
      },
      {
        id: 'ikas-events',
        number: '03',
        title: 'IKAS EVENTS',
        subtitle: 'Event Planning, Coordination & Management',
        description:
          'End-to-end planning, vendor coordination, ushering, protocol, event-day management and complete before, during and after venue cleaning for private, traditional and corporate events.',
        to: '/events',
        imageSlot: {
          category: 'IKAS Events · 05',
          label: 'Elegantly arranged wedding, kwanjula or corporate conference venue in Uganda',
          alt: 'IKAS Events team in branded uniforms performing post-event outdoor venue clean-up',
          src: eventImage,
        },
      },
      {
        id: 'ikas-facility-support',
        number: '04',
        title: 'IKAS FACILITY SUPPORT',
        subtitle: 'Integrated Property & Facility Solutions',
        description:
          'Coordinated property support, janitorial services, hygiene-supply management, waste-management support, grounds coordination and facility inspections delivered with qualified teams and approved partners.',
        to: '/services#ikas-facility-support',
        imageSlot: {
          category: 'IKAS Facility Support · 06',
          label: 'Facility supervisor inspecting commercial building premises and maintenance standards',
          alt: 'IKAS Facility Support team in branded uniforms cleaning and sanitising a healthcare facility',
          src: facilityImage,
        },
      },
    ] satisfies HomeServiceItem[],
  },

  whyChoose: {
    eyebrow: 'Why Choose IKAS',
    heading: 'DEPENDABLE STANDARDS. BUILT AROUND EVERY CLIENT.',
    description:
      'Every assignment is backed by trained teams, active supervision and transparent service systems designed to protect your space and peace of mind.',
    items: [
      {
        icon: 'users',
        title: 'Professional Personnel',
        description:
          'Trained, uniformed staff carrying company identification and upholding strict standards of conduct, privacy and respect.',
      },
      {
        icon: 'clock',
        title: 'Reliable Service',
        description:
          'We value punctuality, consistency and follow-through so residential and corporate clients can depend on every visit.',
      },
      {
        icon: 'sliders',
        title: 'Flexible Solutions',
        description:
          'Services tailored to your schedule, premises and budget—from single assignments to recurring long-term contracts.',
      },
      {
        icon: 'shieldCheck',
        title: 'Quality Control',
        description:
          'Supervisors actively monitor assignments using checklists and Standard Operating Procedures to verify agreed outcomes.',
      },
      {
        icon: 'layers',
        title: 'Integrated Solutions',
        description:
          'Facility cleaning, hygiene, property support and full event management delivered under one accountable company.',
      },
      {
        icon: 'heartHandshake',
        title: 'Customer Focus',
        description:
          'We listen carefully, gather structured feedback and continuously refine our delivery around client expectations.',
      },
    ] satisfies WhyChooseItem[],
  },

  approach: {
    eyebrow: 'Our Service Approach',
    heading: 'A STRUCTURED SIX-STAGE DELIVERY SYSTEM.',
    description:
      'We do not rely on guesswork. Every residential, commercial and event assignment follows a clear operational sequence from initial assessment to post-service follow-up.',
    stages: [
      {
        number: '01',
        title: 'ASSESS',
        description: 'Understand the space, scope, schedule and specific client requirements.',
      },
      {
        number: '02',
        title: 'PLAN',
        description: 'Prepare an operational plan, team allocation, equipment and checklist.',
      },
      {
        number: '03',
        title: 'EXECUTE',
        description: 'Deliver the service thoroughly according to IKAS Standard Operating Procedures.',
      },
      {
        number: '04',
        title: 'INSPECT',
        description: 'Supervisors inspect completed work against agreed quality benchmarks.',
      },
      {
        number: '05',
        title: 'HANDOVER',
        description: 'Present the clean, organised space or restored venue ready for use.',
      },
      {
        number: '06',
        title: 'FOLLOW-UP',
        description: 'Gather client feedback and apply insights for continuous improvement.',
      },
    ] satisfies ProcessStage[],
    cta: { label: 'Explore Our Full Approach', to: '/approach' },
  },

  eventsSpotlight: {
    eyebrow: 'IKAS Events Division',
    heading: 'WE MAKE EVERY OCCASION COUNT.',
    description:
      'A successful event requires more than beautiful décor—it demands disciplined planning, seamless vendor coordination, attentive event-day management and spotless venue presentation from arrival to final handover.',
    uniqueAdvantage:
      'Our unique advantage: IKAS delivers both full event management and professional before, during and after venue cleaning under one roof.',
    pillars: [
      'Event Planning & Concept Development',
      'Vendor, Décor & Logistics Coordination',
      'Ushering, Protocol & VIP Management',
      'Before, During & After Venue Cleaning',
    ],
    cta: { label: 'Explore IKAS Events', to: '/events' },
    primaryImageSlot: {
      category: 'Events Spotlight · 07',
      label: 'Wide editorial shot of an elegantly styled Ugandan wedding, kwanjula or corporate gala venue',
      alt: 'IKAS Events styled wedding and corporate venue',
    },
    secondaryImageSlot: {
      category: 'Events Coordination · 08',
      label: 'Event coordinator and uniformed ushers welcoming guests with poise and precision',
      alt: 'IKAS Events coordination and ushering team in action',
    },
  },

  qualityAssurance: {
    eyebrow: 'Quality Assurance',
    heading: 'CONSISTENT, MEASURABLE & PROFESSIONAL RESULTS.',
    quote:
      'Our objective is not simply to complete an assignment, but to deliver consistent, measurable and professional results every time.',
    description:
      'We protect our clients’ premises, guests and teams through disciplined operational controls, proper equipment handling and ongoing supervisor oversight.',
    practices: [
      'Structured staff training & onboarding',
      'Written Standard Operating Procedures',
      'Task-specific cleaning & service checklists',
      'Active on-site supervisor inspections',
      'Appropriate cleaning products & equipment handling',
      'Health, safety & hygiene compliance',
      'Client feedback & regular service reviews',
      'Ongoing team performance monitoring',
    ],
    cta: { label: 'View Our Quality & Staff Standards', to: '/approach' },
  },

  finalCta: {
    eyebrow: 'Start a Conversation',
    title: "LET'S MAKE YOUR SPACE BETTER.",
    description:
      'Whether you need dependable residential cleaning, a corporate facility partner or complete event planning and venue support across Uganda, our team is ready to prepare a tailored proposal.',
    primaryCtaLabel: 'Request a Quote',
    primaryCtaTo: '/contact',
    secondaryCtaLabel: 'Explore Our Services',
    secondaryCtaTo: '/services',
  },
} as const;
