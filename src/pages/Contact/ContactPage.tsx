import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { Reveal } from '@/components/common/Reveal';
import { SeoHead } from '@/components/common/SeoHead';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { PageHero } from '@/components/sections/PageHero';
import { siteConfig } from '@/data/siteConfig';

export default function ContactPage() {
  const whatsappDigits = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  const whatsappHref = whatsappDigits
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        siteConfig.contact.whatsappDefaultMessage
      )}`
    : '';

  return (
    <>
      <SeoHead
        title="Contact Us & Request a Quote"
        description="Contact IKAS Integrated Facility Solutions Ltd in Uganda to request a quote for residential cleaning, corporate facility services, event planning and management, or facility support."
        path="/contact"
      />

      <PageHero
        eyebrow="Contact IKAS"
        title="LET'S MAKE YOUR SPACE BETTER."
        description="Reach out for a residential cleaning visit, a recurring corporate facility contract, or complete event planning, management and venue support."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <section className="bg-surface-neutral py-14 lg:py-18">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Contact Information Column */}
            <Reveal variant="fade-up" className="lg:col-span-5">
            <aside className="space-y-8">
              <div>
                <p className="eyebrow text-brand-primary">Direct Information</p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-black sm:text-3xl">
                  Connect With Our Team
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-charcoal sm:text-base">
                  Whether you are managing a corporate premise, preparing for a family or
                  institutional event, or maintaining your home, we are ready to discuss your
                  requirements.
                </p>
              </div>

              <div className="divide-y divide-border-subtle border-y border-border-subtle">
                <div className="flex items-start gap-4 py-5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-ink-black">
                      Office Location
                    </p>
                    <p className="mt-1 text-sm text-ink-charcoal">{siteConfig.contact.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-ink-black">
                      Telephone
                    </p>
                    <p className="mt-1 text-sm text-ink-charcoal">{siteConfig.contact.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-ink-black">
                      Official Email
                    </p>
                    <p className="mt-1 text-sm text-ink-charcoal">{siteConfig.contact.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-ink-black">
                      Operating Hours
                    </p>
                    <p className="mt-1 text-sm text-ink-charcoal">{siteConfig.contact.hours}</p>
                  </div>
                </div>
              </div>

              {/* Conditional WhatsApp CTA — activates automatically once official number is set */}
              {whatsappHref && (
                <div className="rounded-sm bg-ink-black p-6 text-white">
                  <p className="eyebrow text-brand-primary">Direct Messaging</p>
                  <p className="mt-2 font-display text-lg font-bold">Prefer WhatsApp?</p>
                  <p className="mt-1.5 text-sm text-white/75">
                    Message our client desk directly for quick scheduling and enquiries.
                  </p>
                  <div className="mt-5">
                    <Button href={whatsappHref} target="_blank" rel="noreferrer">
                      <MessageCircle className="h-4 w-4" />
                      <span>Chat on WhatsApp</span>
                    </Button>
                  </div>
                </div>
              )}

              {/* Conditional Social Links — activates once official profiles are supplied */}
              {siteConfig.contact.socialLinks.length > 0 && (
                <div>
                  <p className="eyebrow mb-3 text-ink-muted">Follow IKAS</p>
                  <div className="flex flex-wrap gap-2.5">
                    {siteConfig.contact.socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-sm border border-border-subtle bg-surface-white px-4 py-2 text-xs font-semibold text-ink-black transition-colors hover:border-brand-primary hover:text-brand-primary"
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </aside>
            </Reveal>

            {/* Right Validated Enquiry Form Column */}
            <Reveal variant="fade-up" delay={0.08} className="lg:col-span-7">
              <EnquiryForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
