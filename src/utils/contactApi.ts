import { siteConfig } from '@/data/siteConfig';

export interface ContactEnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  mode: 'live' | 'preview';
  message: string;
}

/**
 * Submits the enquiry to the configured VITE_CONTACT_FORM_ENDPOINT.
 * Never embeds API keys or private credentials in frontend code.
 * If no endpoint is configured yet, runs a safe client-side preview simulation
 * so the form UX can be tested prior to production backend wiring.
 */
export async function submitContactEnquiry(
  payload: ContactEnquiryPayload
): Promise<ContactSubmissionResult> {
  const endpoint = siteConfig.integrations.contactFormEndpoint;

  if (!endpoint) {
    await new Promise((resolve) => window.setTimeout(resolve, 700));
    return {
      ok: true,
      mode: 'preview',
      message:
        'Thank you for your enquiry. Your details passed validation (preview mode — connect VITE_CONTACT_FORM_ENDPOINT before public launch).',
    };
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...payload,
      source: 'IKAS Website Contact Form',
      submittedAt: new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    throw new Error('We could not send your enquiry right now. Please try again shortly.');
  }

  return {
    ok: true,
    mode: 'live',
    message:
      'Thank you for contacting IKAS Integrated Facility Solutions Ltd. Our team has received your enquiry and will respond promptly.',
  };
}
