import briefImage from '@/assets/images/brief.jpg';

export interface CoreValue {
  number: string;
  title: string;
  description: string;
}

export interface ManagementRole {
  tier: string;
  title: string;
  responsibility: string;
}

export interface TeamMember {
  /** Placeholder until the official name is supplied by IKAS */
  name: string;
  role: string;
  focus: string;
  /** Set once the official portrait is supplied */
  photoSrc?: string;
}

export const aboutData = {
  team: {
    eyebrow: 'Our Team',
    heading: 'THE PEOPLE BEHIND EVERY ASSIGNMENT.',
    description:
      'Clear leadership and on-site supervision stand behind every IKAS contract and event, from company direction to the teams working on your premises.',
    members: [
      {
        name: '[Full Name]',
        role: 'Managing Director',
        focus: 'Company leadership, strategy, partnerships and corporate direction.',
      },
      {
        name: '[Full Name]',
        role: 'Operations & Facility Manager',
        focus: 'Daily operations, staff deployment and facility-service delivery.',
      },
      {
        name: '[Full Name]',
        role: 'Events Manager',
        focus: 'Event planning, coordination, client communication and execution.',
      },
      {
        name: '[Full Name]',
        role: 'Facility Supervisor / Event Coordinator',
        focus: 'Supervising teams, monitoring quality and meeting agreed standards.',
      },
      {
        name: '[Full Name]',
        role: 'Team Leader',
        focus: 'Coordinating cleaning, facility-support and event-support teams.',
      },
    ] satisfies TeamMember[],
  },

  hero: {
    eyebrow: 'About IKAS',
    title: 'BUILT ON PROFESSIONALISM, STRUCTURE & DEPENDABLE DELIVERY.',
    description:
      'IKAS Integrated Facility Solutions Ltd is a Ugandan facility-services and events-management company dedicated to creating clean, organised, safe and memorable environments.',
  },

  introduction: {
    eyebrow: 'Company Introduction',
    heading: 'INTEGRATED CARE FOR SPACES AND OCCASIONS.',
    paragraphs: [
      'IKAS Integrated Facility Solutions Ltd provides reliable, high-quality facility and event solutions to residential, corporate, commercial, institutional and private clients across Uganda.',
      'We provide professional cleaning, hygiene, facility support, event planning, event coordination and event management services—combining well-trained personnel, appropriate equipment, quality products, effective planning and structured service systems.',
      'Our engagements range from one-time residential assignments and private celebrations to recurring commercial cleaning contracts, corporate facility support and full event-management delivery. As the company grows, IKAS continues to expand progressively into broader facility-management, property-support and outsourced business-support services.',
    ],
    imageSlot: {
      category: 'About IKAS · 09',
      label: 'IKAS operations supervisor and uniformed team conducting a pre-service briefing inside a modern Kampala facility',
      alt: 'IKAS supervisor briefing uniformed facility team members with cleaning supplies on site',
      src: briefImage,
    },
  },

  visionMission: {
    vision: {
      eyebrow: 'Our Vision',
      text: 'To become a trusted and leading integrated facility and events-solutions company in Uganda, recognised for professionalism, reliability, innovation and exceptional service delivery.',
    },
    mission: {
      eyebrow: 'Our Mission',
      text: "To provide professional, affordable and dependable facility and event solutions that improve the cleanliness, hygiene, safety, appearance and functionality of our clients' environments while creating meaningful employment opportunities.",
    },
  },

  coreValues: {
    eyebrow: 'Our Core Values',
    heading: 'EIGHT PRINCIPLES THAT GOVERN EVERY ASSIGNMENT.',
    items: [
      {
        number: '01',
        title: 'Professionalism',
        description: 'We maintain high standards of conduct, appearance and service delivery.',
      },
      {
        number: '02',
        title: 'Reliability',
        description: 'We honour our commitments and ensure that clients can depend on our services.',
      },
      {
        number: '03',
        title: 'Integrity',
        description: 'We operate honestly, transparently and responsibly.',
      },
      {
        number: '04',
        title: 'Quality',
        description: 'We continuously maintain and improve our service standards.',
      },
      {
        number: '05',
        title: 'Respect',
        description: 'We treat our clients, employees, suppliers and partners with dignity.',
      },
      {
        number: '06',
        title: 'Safety & Hygiene',
        description: 'We prioritise safe working practices and healthy environments.',
      },
      {
        number: '07',
        title: 'Customer Satisfaction',
        description:
          'We listen to our clients and continuously improve our services based on their needs.',
      },
      {
        number: '08',
        title: 'Innovation',
        description:
          'We embrace modern methods, technology and better practices to improve service delivery.',
      },
    ] satisfies CoreValue[],
  },

  managementStructure: {
    eyebrow: 'Management Structure',
    heading: 'CLEAR ACCOUNTABILITY AT EVERY OPERATIONAL LEVEL.',
    description:
      'Every contract and event is backed by structured leadership, on-site supervision and clearly defined operational roles.',
    roles: [
      {
        tier: 'Executive Leadership',
        title: 'Managing Director',
        responsibility:
          'Responsible for overall company leadership, strategy, business development, partnerships and corporate direction.',
      },
      {
        tier: 'Departmental Leadership',
        title: 'Operations & Facility Manager',
        responsibility:
          'Responsible for daily operations, staff deployment, facility-service delivery and operational performance.',
      },
      {
        tier: 'Departmental Leadership',
        title: 'Events Manager',
        responsibility:
          'Responsible for event planning, coordination, management, client communication and event execution.',
      },
      {
        tier: 'Field Supervision',
        title: 'Facility Supervisors / Event Coordinators',
        responsibility:
          'Responsible for supervising teams, monitoring quality and ensuring assignments are delivered according to agreed standards.',
      },
      {
        tier: 'Site Coordination',
        title: 'Team Leaders',
        responsibility:
          'Coordinate cleaning, facility-support and event-support teams on site.',
      },
      {
        tier: 'Service Delivery',
        title: 'Cleaning, Facility & Event Staff',
        responsibility:
          'Deliver services thoroughly according to IKAS standards and Standard Operating Procedures.',
      },
    ] satisfies ManagementRole[],
  },

  peopleAndCommitment: {
    peopleEyebrow: 'Our People',
    peopleHeading: 'TRAINED PERSONNEL WHO RESPECT YOUR SPACE.',
    peopleText:
      'IKAS employs and trains personnel who demonstrate professionalism, reliability, responsibility and respect for clients and their property. For large events and specialised assignments, IKAS engages additional trained personnel and qualified service partners according to operational requirements.',
    commitmentEyebrow: 'Our Commitment',
    commitmentHeading: 'MORE THAN CLEAN. ENVIRONMENTS THAT WORK.',
    commitmentParagraphs: [
      'IKAS Integrated Facility Solutions Ltd is committed to delivering clean, hygienic, safe, organised and professionally managed environments while building strong and lasting relationships with our clients.',
      'We believe that a well-maintained environment is more than just clean—it contributes to health, comfort, productivity, safety, professionalism and a positive experience. Through IKAS Events, we also believe that a successful event requires proper planning, coordination, professional management, attention to detail and reliable execution.',
      'Our commitment is therefore to provide professional people, dependable services and practical solutions that allow our clients to focus on what they do best.',
    ],
  },
} as const;
