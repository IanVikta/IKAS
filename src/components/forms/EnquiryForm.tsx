import { useEffect, useRef, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { z } from 'zod';
import { Button } from '@/components/common/Button';
import { submitContactEnquiry, type ContactSubmissionResult } from '@/utils/contactApi';
import { cn } from '@/utils/cn';

const SERVICE_OPTIONS = [
  'Residential Cleaning',
  'Corporate Cleaning',
  'Event Planning and Management',
  'Facility Support',
  'Other Enquiry',
] as const;

const serviceQueryMap: Record<string, (typeof SERVICE_OPTIONS)[number]> = {
  residential: 'Residential Cleaning',
  home: 'Residential Cleaning',
  corporate: 'Corporate Cleaning',
  events: 'Event Planning and Management',
  facility: 'Facility Support',
};

const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(120, 'Name is too long.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .min(9, 'Please enter a valid phone number.')
    .max(24, 'Phone number is too long.')
    .regex(/^[+\d][\d\s\-()]{7,23}$/, 'Please enter a valid telephone or WhatsApp number.'),
  service: z.enum(SERVICE_OPTIONS, {
    errorMap: () => ({ message: 'Please select the service you require.' }),
  }),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a brief description of your requirements (at least 10 characters).')
    .max(2000, 'Message must be 2,000 characters or fewer.'),
  // Hidden anti-spam honeypot field — must stay empty for real users
  website: z.string().max(0).optional(),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

const inputBaseClasses =
  'mt-2 block w-full rounded-sm border bg-surface-white px-4 py-3 text-sm text-ink-black placeholder:text-ink-muted/70 transition-colors focus:border-ink-black focus:outline-none';

export function EnquiryForm() {
  const [searchParams] = useSearchParams();
  const renderedAtRef = useRef<number>(Date.now());
  const [submission, setSubmission] = useState<ContactSubmissionResult | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const queryService = searchParams.get('service')?.toLowerCase() ?? '';
  const defaultService = serviceQueryMap[queryService] ?? 'Residential Cleaning';

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      service: defaultService,
      message: '',
      website: '',
    },
  });

  useEffect(() => {
    if (queryService && serviceQueryMap[queryService]) {
      setValue('service', serviceQueryMap[queryService]);
    }
  }, [queryService, setValue]);

  const onSubmit = async (values: EnquiryFormValues) => {
    setSubmitError(null);

    // Lightweight bot check: reject instant submissions (< 1.5s) or filled honeypot
    if (values.website || Date.now() - renderedAtRef.current < 1500) {
      setSubmission({
        ok: true,
        mode: 'live',
        message: 'Thank you for your enquiry.',
      });
      return;
    }

    try {
      const result = await submitContactEnquiry({
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        service: values.service,
        message: values.message,
      });
      setSubmission(result);
      reset({
        fullName: '',
        email: '',
        phone: '',
        service: defaultService,
        message: '',
        website: '',
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred. Please try again.'
      );
    }
  };

  if (submission?.ok) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-sm border border-border-subtle bg-surface-white p-8 sm:p-10"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-brand-tint text-brand-primary">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-ink-black">
          Enquiry Received
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-charcoal sm:text-base">
          {submission.message}
        </p>
        <div className="mt-7">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setSubmission(null);
              renderedAtRef.current = Date.now();
            }}
          >
            <span>Send Another Enquiry</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-sm border border-border-subtle bg-surface-white p-6 sm:p-10"
    >
      <div className="mb-8 border-b border-border-subtle pb-6">
        <p className="eyebrow text-brand-primary">Request a Quote</p>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-black">
          Tell Us About Your Space or Event
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Complete the form below and our team will respond with next steps.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-sm border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Hidden Honeypot Anti-Spam Field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="space-y-6">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block font-display text-xs font-semibold uppercase tracking-[0.08em] text-ink-black">
            Full Name <span className="text-brand-primary">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="e.g. Sarah Nakato"
            aria-invalid={Boolean(errors.fullName)}
            className={cn(
              inputBaseClasses,
              errors.fullName ? 'border-red-500' : 'border-border-subtle'
            )}
            {...register('fullName')}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        {/* Email & Phone */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="block font-display text-xs font-semibold uppercase tracking-[0.08em] text-ink-black">
              Email Address <span className="text-brand-primary">*</span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              aria-invalid={Boolean(errors.email)}
              className={cn(
                inputBaseClasses,
                errors.email ? 'border-red-500' : 'border-border-subtle'
              )}
              {...register('email')}
            />
            {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="block font-display text-xs font-semibold uppercase tracking-[0.08em] text-ink-black">
              Phone Number <span className="text-brand-primary">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="e.g. +256 7XX XXX XXX"
              aria-invalid={Boolean(errors.phone)}
              className={cn(
                inputBaseClasses,
                errors.phone ? 'border-red-500' : 'border-border-subtle'
              )}
              {...register('phone')}
            />
            {errors.phone && <p className="mt-1.5 text-xs text-red-600">{errors.phone.message}</p>}
          </div>
        </div>

        {/* Service Required */}
        <div>
          <label htmlFor="service" className="block font-display text-xs font-semibold uppercase tracking-[0.08em] text-ink-black">
            Service Required <span className="text-brand-primary">*</span>
          </label>
          <select
            id="service"
            aria-invalid={Boolean(errors.service)}
            className={cn(
              inputBaseClasses,
              errors.service ? 'border-red-500' : 'border-border-subtle'
            )}
            {...register('service')}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1.5 text-xs text-red-600">{errors.service.message}</p>
          )}
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block font-display text-xs font-semibold uppercase tracking-[0.08em] text-ink-black">
            Message / Requirements <span className="text-brand-primary">*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Share your location, approximate property or event size, preferred date, or service frequency..."
            aria-invalid={Boolean(errors.message)}
            className={cn(
              inputBaseClasses,
              'resize-y',
              errors.message ? 'border-red-500' : 'border-border-subtle'
            )}
            {...register('message')}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-red-600">{errors.message.message}</p>
          )}
        </div>

        <div className="pt-2">
          <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Sending Enquiry...</span>
              </>
            ) : (
              <>
                <span>Submit Enquiry</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </>
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
