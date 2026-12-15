import { Check } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { EditorialImage } from '@/components/common/EditorialImage';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SeoHead } from '@/components/common/SeoHead';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { PageHero } from '@/components/sections/PageHero';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { approachData } from '@/data/approachData';
import { homeData } from '@/data/homeData';

export default function ApproachPage() {
  const { hero, processIntro, qualityAssurance, staffStandards } = approachData;

  return (
    <>
      <SeoHead
        title="Our Approach & Quality Assurance"
        description="Discover IKAS Integrated Facility Solutions Ltd's 6-stage operational process (Assess, Plan, Execute, Inspect, Handover, Follow-up), 10 quality assurance practices, and personnel standards."
        path="/approach"
      />

      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Approach' }]}
      />

      {/* 6-Stage Operational Process */}
      <section className="border-b border-border-subtle bg-surface-white py-14 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow={processIntro.eyebrow}
            title={processIntro.heading}
            description={processIntro.description}
          />
          <Reveal className="mt-14">
            <ProcessTimeline stages={homeData.approach.stages} />
          </Reveal>
        </Container>
      </section>

      {/* Quality Assurance — 10 Controls */}
      <section className="border-b border-border-subtle bg-surface-neutral py-14 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={qualityAssurance.eyebrow}
                title={qualityAssurance.heading}
              />
            </div>
            <div className="lg:col-span-5">
              <blockquote className="border-l-2 border-brand-primary pl-5 font-display text-base font-semibold leading-relaxed text-ink-black">
                “{qualityAssurance.statement}”
              </blockquote>
            </div>
          </div>

          <StaggerGroup stagger={0.05} className="mt-12 grid border-t border-ink-black/15 sm:grid-cols-2">
            {qualityAssurance.practices.map((item, idx) => (
              <StaggerItem
                key={item.number}
                className={`border-b border-ink-black/15 py-7 sm:px-8 ${
                  idx % 2 === 0 ? 'sm:border-r sm:pl-0' : 'sm:pr-0'
                }`}
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs font-semibold text-brand-primary">
                    {item.number}
                  </span>
                  <h3 className="font-display text-lg font-bold text-ink-black">{item.title}</h3>
                </div>
                <p className="mt-2.5 pl-8 text-sm leading-relaxed text-ink-charcoal">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Personnel Standards */}
      <section className="bg-surface-white py-14 lg:py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <SectionHeading
                eyebrow={staffStandards.eyebrow}
                title={staffStandards.heading}
                description={staffStandards.description}
              />

              <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                All IKAS Personnel Are Expected To:
              </p>

              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {staffStandards.expectations.map((expectation) => (
                  <li
                    key={expectation}
                    className="flex items-start gap-3 border-b border-border-subtle pb-3 text-sm font-medium text-ink-black"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{expectation}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal variant="curtain" duration={0.7} delay={0.08} className="lg:col-span-5">
              <EditorialImage
                aspect="4/5"
                placeholderCategory={staffStandards.imageSlot.category}
                placeholderLabel={staffStandards.imageSlot.label}
                alt={staffStandards.imageSlot.alt}
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaBanner
        eyebrow="Experience the Standard"
        title="PUT OUR PROCESS TO WORK FOR YOUR SPACE."
        description="Request an initial assessment and tailored quote for your residence, office, institution or upcoming event."
        primaryCtaLabel="Request a Quote"
        primaryCtaTo="/contact"
        secondaryCtaLabel="View Our Services"
        secondaryCtaTo="/services"
      />
    </>
  );
}
