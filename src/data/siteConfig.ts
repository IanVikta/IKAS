export interface NavItem {
  label: string;
  to: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const siteConfig = {
  company: {
    legalName: 'IKAS Integrated Facility Solutions Ltd',
    shortName: 'IKAS',
    tagline: 'Clean Spaces. Exceptional Service.',
    serviceSummary:
      'Facility Services | Cleaning & Hygiene | Event Planning | Event Coordination | Event Management | Facility Support',
    country: 'Uganda',
    copyrightYear: new Date().getFullYear(),
  },

  navigation: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Our Services', to: '/services' },
    { label: 'IKAS Events', to: '/events' },
    { label: 'Our Approach', to: '/approach' },
    { label: 'Contact', to: '/contact' },
  ] satisfies NavItem[],

  primaryCta: {
    label: 'Request a Quote',
    to: '/contact',
  },

  /**
   * Contact details & external endpoints.
   * Official details are intentionally kept as clearly marked placeholders
   * until supplied by IKAS Integrated Facility Solutions Ltd.
   */
  contact: {
    address: '[Official Kampala Address — Pending Confirmation]',
    phone: '[Official Telephone Number — Pending Confirmation]',
    email: '[Official Email Address — Pending Confirmation]',
    hours: '[Business Operating Hours — Pending Confirmation]',
    /** Set via VITE_WHATSAPP_NUMBER (digits only, e.g. 2567XXXXXXXX) once supplied */
    whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() || '',
    whatsappDefaultMessage:
      'Hello IKAS, I would like to enquire about your facility or event services.',
    /** Add official URLs once supplied; empty array hides dead social links */
    socialLinks: [] as SocialLink[],
  },

  integrations: {
    /** Set via VITE_CONTACT_FORM_ENDPOINT once an approved form backend is selected */
    contactFormEndpoint:
      (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim() || '',
    /** Set via VITE_SITE_URL once official domain is confirmed */
    siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined)?.trim() || '',
  },
} as const;
