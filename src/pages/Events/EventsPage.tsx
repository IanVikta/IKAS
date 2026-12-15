import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { EditorialImage } from '@/components/common/EditorialImage';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SeoHead } from '@/components/common/SeoHead';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { PageHero } from '@/components/sections/PageHero';
import { eventsData } from '@/data/eventsData';
import { cn } from '@/utils/cn';

export default function EventsPage() {
  const { hero, advantage, pillars, venueCleaning, supportedEvents } = eventsData;

  return (
    <>
      <SeoHead
        title="IKAS Events — Event Planning, Coordination, Management & Venue Cleaning"
        description="IKAS Events delivers professional event planning, coordination, event-day management, and before/during/after venue cleaning for weddings, kwanjula, corporate conferences and private occasions in Uganda."
        path="/events"
      />

      <PageHero
        theme="dark"
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'IKAS Events' }]}
        actions={
          <>
            <Button to="/contact?service=events" size="lg" className="w-full sm:w-auto">
              <span>Plan Your Event With IKAS</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button href="#venue-support" variant="outline-light" size="lg" className="w-full sm:w-auto">
              <span>Before / During / After Model</span>
            </Button>
          </>
        }
      />

      {/* Unique Advantage Editorial Split */}
      <section className="border-b border-border-subtle bg-surface-white py-14 lg:py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                eyebrow={advantage.eyebrow}
                title={advantage.heading}
                description={advantage.description}
              />
              <div className="mt-8 border-l-2 border-brand-primary pl-5">
                <p className="font-display text-base font-semibold leading-relaxed text-ink-black">
                  Event Planning + Vendor Coordination + Event-Day Management + Complete Venue Cleaning
                </p>
                <p className="mt-1.5 text-sm text-ink-muted">
                  Delivered cohesively by one professional company.
                </p>
              </div>
            </Reveal>

            <Reveal variant="curtain" duration={0.7} delay={0.08} className="grid gap-5 sm:grid-cols-12 lg:col-span-6">
              <div className="sm:col-span-12">
                <EditorialImage
                  aspect="16/10"
                  placeholderCategory={advantage.primaryImageSlot.category}
                  placeholderLabel={advantage.primaryImageSlot.label}
                  alt={advantage.primaryImageSlot.alt}
                />
              </div>
              <div className="sm:col-span-12">
                <EditorialImage
                  aspect="16/9"
                  placeholderCategory={advantage.secondaryImageSlot.category}
                  placeholderLabel={advantage.secondaryImageSlot.label}
                  alt={advantage.secondaryImageSlot.alt}
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 3 Event Delivery Pillars (Planning, Coordination, Management) */}
      <section className="border-b border-border-subtle bg-surface-neutral py-14 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="Event Capabilities"
            title="STRUCTURED DELIVERY FROM CONCEPT TO FINAL CURTAIN."
          />

          <StaggerGroup stagger={0.08} className="mt-12 grid border-t border-ink-black/15 lg:grid-cols-3">
            {pillars.map((pillar, idx) => (
              <StaggerItem
                key={pillar.number}
                className={cn(
                  'border-b border-ink-black/15 py-10 lg:px-9 lg:py-12',
                  idx < pillars.length - 1 && 'lg:border-r',
                  idx === 0 && 'lg:pl-0',
                  idx === pillars.length - 1 && 'lg:pr-0'
                )}
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-4xl font-light text-brand-primary">
                    {pillar.number}
                  </span>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-ink-black">
                    {pillar.title}
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-charcoal sm:text-[15px]">
                  {pillar.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-border-subtle pt-6">
                  {pillar.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink-charcoal">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Before / During / After Venue Cleaning Model (Dark Editorial Band) */}
      <section id="venue-support" className="scroll-mt-24 bg-ink-black py-20 text-white lg:py-28">
        <Container>
          <SectionHeading
            theme="dark"
            eyebrow={venueCleaning.eyebrow}
            title={venueCleaning.heading}
            description={venueCleaning.description}
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {venueCleaning.phases.map((item, idx) => (
              <Reveal key={item.phase} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-sm border border-border-dark bg-[#101010] p-7 sm:p-8">
                  <div className="flex items-center justify-between border-b border-border-dark pb-4">
                    <span className="eyebrow text-brand-primary">{item.timing}</span>
                    <span className="font-mono text-xs text-white/45">0{idx + 1}</span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-white">{item.phase}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/70">{item.summary}</p>

                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-border-dark pt-5">
                    {item.items.map((task) => (
                      <li key={task} className="flex items-start gap-2.5 text-sm text-white/85">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Supported Events Directory */}
      <section className="bg-surface-white py-14 lg:py-20">
        <Container>
          <SectionHeading eyebrow={supportedEvents.eyebrow} title={supportedEvents.heading} />

          <div className="mt-12 grid gap-10 border-t border-ink-black/15 pt-10 md:grid-cols-2 lg:gap-16">
            <div>
              <p className="eyebrow mb-5 text-brand-primary">Social &amp; Traditional Ceremonies</p>
              <ul className="divide-y divide-border-subtle border-y border-border-subtle">
                {supportedEvents.socialAndTraditional.map((eventType) => (
                  <li
                    key={eventType}
                    className="py-3.5 font-display text-base font-semibold text-ink-black"
                  >
                    {eventType}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow mb-5 text-brand-primary">Corporate &amp; Institutional Events</p>
              <ul className="divide-y divide-border-subtle border-y border-border-subtle">
                {supportedEvents.corporateAndInstitutional.map((eventType) => (
                  <li
                    key={eventType}
                    className="py-3.5 font-display text-base font-semibold text-ink-black"
                  >
                    {eventType}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <CtaBanner
        theme="dark"
        eyebrow="IKAS Events"
        title="PLANNING AN UPCOMING CELEBRATION OR CORPORATE EVENT?"
        description="Share your date, guest count and venue requirements. Our Events Manager will prepare a structured plan covering coordination, management and venue care."
        primaryCtaLabel="Request an Event Quote"
        primaryCtaTo="/contact?service=events"
        secondaryCtaLabel="Explore All Services"
        secondaryCtaTo="/services"
      />
    </>
  );
}
