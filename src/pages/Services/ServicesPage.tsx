import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { EditorialImage } from '@/components/common/EditorialImage';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SeoHead } from '@/components/common/SeoHead';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { PageHero } from '@/components/sections/PageHero';
import { servicesData } from '@/data/servicesData';

export default function ServicesPage() {
  const { hero, jumpLinks, home, corporate, events, facilitySupport } = servicesData;

  return (
    <>
      <SeoHead
        title="Our Services"
        description="Explore IKAS Home residential cleaning, IKAS Corporate commercial services, IKAS Events planning and management, and IKAS Facility Support across Uganda."
        path="/services"
      />

      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Services' }]}
      />

      {/* Division Jump Bar */}
      <div className="border-b border-border-subtle bg-surface-white">
        <Container className="py-4">
          <nav aria-label="Service divisions" className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {jumpLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-ink-black transition-colors hover:text-brand-primary"
              >
                <span className="font-mono text-xs text-brand-primary">{item.code}.</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </Container>
      </div>

      {/* A. IKAS HOME */}
      <section id={home.id} className="scroll-mt-24 border-b border-border-subtle bg-surface-white py-14 lg:py-20">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <SectionHeading
                eyebrow={home.eyebrow}
                title={home.title}
                description={home.description}
              />

              <div className="mt-8 border-y border-border-subtle py-4">
                <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  Flexible Residential Schedules
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-black">
                  {home.schedules.map((schedule) => (
                    <span key={schedule} className="inline-flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" aria-hidden="true" />
                      {schedule}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {home.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-charcoal sm:text-[15px]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <Button to={home.ctaTo}>
                  <span>{home.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </div>
            </Reveal>

            <Reveal variant="curtain" duration={0.7} delay={0.08} className="lg:col-span-5">
              <EditorialImage
                aspect="4/5"
                placeholderCategory={home.imageSlot.category}
                placeholderLabel={home.imageSlot.label}
                alt={home.imageSlot.alt}
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* B. IKAS CORPORATE */}
      <section
        id={corporate.id}
        className="scroll-mt-24 border-b border-border-subtle bg-surface-neutral py-14 lg:py-20"
      >
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal variant="curtain" duration={0.7} className="order-2 lg:order-1 lg:col-span-5">
              <EditorialImage
                aspect="4/5"
                placeholderCategory={corporate.imageSlot.category}
                placeholderLabel={corporate.imageSlot.label}
                alt={corporate.imageSlot.alt}
              />
            </Reveal>

            <Reveal delay={0.08} className="order-1 lg:order-2 lg:col-span-7">
              <SectionHeading
                eyebrow={corporate.eyebrow}
                title={corporate.title}
                description={corporate.description}
              />

              <div className="mt-8 border-y border-border-subtle py-4">
                <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  Engagement Options
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-black">
                  {corporate.contracts.map((contract) => (
                    <span key={contract} className="inline-flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" aria-hidden="true" />
                      {contract}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Organisations &amp; Premises We Serve
              </p>
              <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {corporate.sectors.map((sector) => (
                  <li key={sector} className="flex items-start gap-2.5 text-sm text-ink-charcoal sm:text-[15px]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{sector}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <Button to={corporate.ctaTo} variant="secondary">
                  <span>{corporate.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* C. IKAS EVENTS */}
      <section id={events.id} className="scroll-mt-24 bg-ink-black py-20 text-white lg:py-28">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <SectionHeading
                theme="dark"
                eyebrow={events.eyebrow}
                title={events.title}
                description={events.description}
              />

              <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white/55">
                Core Event Capabilities
              </p>
              <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {events.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5 text-sm text-white/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Button to={events.primaryCtaTo} className="w-full sm:w-auto">
                  <span>{events.primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
                <Button to={events.secondaryCtaTo} variant="outline-light" className="w-full sm:w-auto">
                  <span>{events.secondaryCtaLabel}</span>
                </Button>
              </div>
            </Reveal>

            <Reveal variant="curtain" duration={0.7} delay={0.08} className="space-y-6 lg:col-span-5">
              <EditorialImage
                tone="dark"
                aspect="16/10"
                placeholderCategory={events.imageSlot.category}
                placeholderLabel={events.imageSlot.label}
                alt={events.imageSlot.alt}
              />
              <div className="border-t border-border-dark pt-6">
                <p className="eyebrow mb-4 text-brand-primary">Events We Support</p>
                <div className="flex flex-wrap gap-2">
                  {events.eventTypes.map((type) => (
                    <span
                      key={type}
                      className="rounded-sm border border-border-dark px-3 py-1.5 text-xs text-white/80"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* D. IKAS FACILITY SUPPORT */}
      <section
        id={facilitySupport.id}
        className="scroll-mt-24 bg-surface-white py-14 lg:py-20"
      >
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <SectionHeading
                eyebrow={facilitySupport.eyebrow}
                title={facilitySupport.title}
                description={facilitySupport.description}
              />

              <p className="mt-6 border-l-2 border-brand-primary pl-4 text-sm italic text-ink-muted">
                {facilitySupport.scopeNote}
              </p>

              <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {facilitySupport.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-charcoal sm:text-[15px]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <Button to={facilitySupport.ctaTo} variant="outline">
                  <span>{facilitySupport.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </div>
            </Reveal>

            <Reveal variant="curtain" duration={0.7} delay={0.08} className="lg:col-span-5">
              <EditorialImage
                src={facilitySupport.imageSlot.src}
                aspect="3/2"
                placeholderCategory={facilitySupport.imageSlot.category}
                placeholderLabel={facilitySupport.imageSlot.label}
                alt={facilitySupport.imageSlot.alt}
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaBanner
        eyebrow="Tailored Proposals"
        title="NEED A COMBINED SERVICE PACKAGE?"
        description="Whether you require a recurring commercial contract, residential deep cleaning, or integrated event and venue support, we will structure a clear proposal around your needs."
        primaryCtaLabel="Request a Quote"
        primaryCtaTo="/contact"
        secondaryCtaLabel="See Our Approach"
        secondaryCtaTo="/approach"
      />
    </>
  );
}
