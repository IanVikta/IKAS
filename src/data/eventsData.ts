export interface EventPillar {
  number: string;
  title: string;
  summary: string;
  items: string[];
}

export interface VenueCleaningPhase {
  phase: string;
  timing: string;
  summary: string;
  items: string[];
}

export const eventsData = {
  hero: {
    eyebrow: 'IKAS Events Division',
    title: 'WE MAKE EVERY OCCASION COUNT.',
    description:
      'From intimate traditional ceremonies and weddings to corporate conferences and institutional functions, IKAS Events transforms your vision into a seamless, well-managed experience—complete with professional venue cleaning before, during and after the event.',
  },

  advantage: {
    eyebrow: 'The IKAS Advantage',
    heading: 'ONE ACCOUNTABLE PARTNER FOR EVENT MANAGEMENT & VENUE CARE.',
    description:
      'Most event hosts have to coordinate separate planners, ushering teams and venue-cleaning contractors. IKAS removes that friction by combining disciplined event planning, coordination and event-day management with professional venue preparation, live hygiene support and post-event restoration under one roof.',
    primaryImageSlot: {
      category: 'IKAS Events · Feature · 14',
      label: 'Wide editorial view of an impeccably dressed wedding, kwanjula or corporate gala hall in Kampala',
      alt: 'IKAS Events styled venue presentation',
    },
    secondaryImageSlot: {
      category: 'IKAS Events · Detail · 15',
      label: 'Protocol coordinators and uniformed ushers welcoming VIP guests at an organised reception',
      alt: 'IKAS Events protocol and ushering management',
    },
  },

  pillars: [
    {
      number: '01',
      title: 'Event Planning',
      summary:
        'Structured preparation from initial concept and budget planning to venue and supplier sourcing.',
      items: [
        'Event concept development',
        'Event planning and scheduling',
        'Budget preparation and management',
        'Venue sourcing and coordination',
        'Event programme development',
        'Supplier and vendor sourcing',
        'Event logistics planning',
        'Guest-management planning',
        'Entertainment planning',
        'Décor and setup coordination',
      ],
    },
    {
      number: '02',
      title: 'Event Coordination',
      summary:
        'Aligning every service provider, timeline and technical detail so every part of the occasion runs smoothly.',
      items: [
        'Venue coordination',
        'Catering coordination',
        'Décor coordination',
        'Entertainment and artiste coordination',
        'Photography and videography coordination',
        'Sound and lighting coordination',
        'Guest and ushering coordination',
        'Transportation coordination',
        'Supplier and vendor coordination',
        'Protocol and VIP coordination',
        'Event-day scheduling',
      ],
    },
    {
      number: '03',
      title: 'Event Management',
      summary:
        'Calm, disciplined on-site supervision from guest arrival through programme delivery and final close.',
      items: [
        'Event-day management',
        'Guest reception and management',
        'Ushering services',
        'Protocol management',
        'VIP management',
        'Programme coordination',
        'Vendor supervision',
        'Venue supervision',
        'Time management',
        'Problem-solving and contingency coordination',
        'Post-event supervision',
      ],
    },
  ] satisfies EventPillar[],

  venueCleaning: {
    eyebrow: '04 · Venue Cleaning & Support',
    heading: 'BEFORE, DURING & AFTER — SPOTLESS AT EVERY STAGE.',
    description:
      'Every guest notices how a venue looks and feels. Our dedicated cleaning and venue-support teams keep spaces pristine from pre-setup preparation through final handover.',
    phases: [
      {
        phase: 'Before the Event',
        timing: 'Pre-Event Preparation',
        summary: 'Preparing every surface, guest area and washroom ahead of décor and arrival.',
        items: [
          'Venue preparation',
          'Floor cleaning',
          'Washroom preparation',
          'General dusting',
          'Cleaning of tables and chairs',
          'Event-area preparation',
          'General venue-support services',
        ],
      },
      {
        phase: 'During the Event',
        timing: 'Live Venue Care',
        summary: 'Discreet, responsive hygiene support while your programme unfolds seamlessly.',
        items: [
          'Washroom attendants',
          'Waste collection',
          'Spill management',
          'General cleaning support',
          'Venue cleanliness monitoring',
          'Guest-area support',
        ],
      },
      {
        phase: 'After the Event',
        timing: 'Restoration & Handover',
        summary: 'Thorough post-event restoration so the venue is returned clean and ready.',
        items: [
          'Complete venue clean-up',
          'Waste collection and disposal',
          'Floor cleaning',
          'Washroom cleaning',
          'Cleaning of tables and chairs',
          'General venue restoration',
          'Final venue preparation for handover',
        ],
      },
    ] satisfies VenueCleaningPhase[],
  },

  supportedEvents: {
    eyebrow: 'Occasions We Support',
    heading: 'PRIVATE, TRADITIONAL, CORPORATE & INSTITUTIONAL EVENTS.',
    socialAndTraditional: [
      'Weddings',
      'Introduction ceremonies',
      'Kukyala ceremonies',
      'Kwanjula ceremonies',
      'Birthday celebrations',
      'Baby showers',
      'Graduations',
      'Private parties',
    ],
    corporateAndInstitutional: [
      'Corporate functions',
      'Conferences',
      'Workshops',
      'Seminars',
      'Product launches',
      'Award ceremonies',
      'Concerts',
      'Community events',
      'Institutional events',
    ],
  },
} as const;
