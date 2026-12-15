import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { EditorialImage } from '@/components/common/EditorialImage';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { homeData } from '@/data/homeData';

export function EventsSpotlightSection() {
  const { eventsSpotlight } = homeData;

  return (
    <section className="bg-ink-black py-14 text-white lg:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <Reveal className="lg:col-span-6">
            <SectionHeading
              theme="dark"
              eyebrow={eventsSpotlight.eyebrow}
              title={eventsSpotlight.heading}
              description={eventsSpotlight.description}
            />

            <div className="mt-6 rounded-sm border border-border-dark bg-white/[0.04] p-5">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
                <p className="text-sm leading-relaxed text-white/90 sm:text-base">
                  {eventsSpotlight.uniqueAdvantage}
                </p>
              </div>
            </div>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {eventsSpotlight.pillars.map((pillar) => (
                <li key={pillar} className="flex items-center gap-2.5 text-sm text-white/80">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" aria-hidden="true" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Button to={eventsSpotlight.cta.to} size="lg">
                <span>{eventsSpotlight.cta.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>
          </Reveal>

          {/* Right Curated 2-Image Editorial Collage */}
          <Reveal variant="curtain" duration={0.7} delay={0.1} className="space-y-5 lg:col-span-6">
            <EditorialImage
              tone="dark"
              aspect="16/10"
              placeholderCategory={eventsSpotlight.primaryImageSlot.category}
              placeholderLabel={eventsSpotlight.primaryImageSlot.label}
              alt={eventsSpotlight.primaryImageSlot.alt}
            />
            <div className="grid grid-cols-12 gap-5">
              <div className="col-span-12 sm:col-span-7">
                <EditorialImage
                  tone="dark"
                  aspect="16/10"
                  placeholderCategory={eventsSpotlight.secondaryImageSlot.category}
                  placeholderLabel={eventsSpotlight.secondaryImageSlot.label}
                  alt={eventsSpotlight.secondaryImageSlot.alt}
                />
              </div>
              <div className="col-span-12 flex flex-col justify-between rounded-sm border border-border-dark bg-[#121212] p-5 sm:col-span-5">
                <p className="eyebrow text-brand-primary">Complete Event Cycle</p>
                <div className="mt-4 space-y-2 text-xs text-white/75">
                  <p className="flex items-center justify-between border-b border-border-dark pb-2">
                    <span className="font-semibold text-white">Before</span>
                    <span>Venue Prep</span>
                  </p>
                  <p className="flex items-center justify-between border-b border-border-dark pb-2">
                    <span className="font-semibold text-white">During</span>
                    <span>Live Support</span>
                  </p>
                  <p className="flex items-center justify-between">
                    <span className="font-semibold text-white">After</span>
                    <span>Restoration</span>
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
