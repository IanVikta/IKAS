import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { EditorialImage } from '@/components/common/EditorialImage';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SeoHead } from '@/components/common/SeoHead';
import { TeamSection } from '@/components/sections/TeamSection';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { PageHero } from '@/components/sections/PageHero';
import { aboutData } from '@/data/aboutData';
import { cn } from '@/utils/cn';

export default function AboutPage() {
  const { hero, introduction, visionMission, coreValues, managementStructure, peopleAndCommitment } =
    aboutData;

  return (
    <>
      <SeoHead
        title="About Us"
        description="Learn about IKAS Integrated Facility Solutions Ltd — our company profile, vision, mission, eight core values, management structure, and commitment across Uganda."
        path="/about"
      />

      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* Company Introduction */}
      <section className="border-b border-border-subtle bg-surface-white py-14 lg:py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <SectionHeading eyebrow={introduction.eyebrow} title={introduction.heading} />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-charcoal sm:text-lg">
                {introduction.paragraphs.map((p) => (
                  <p key={p.slice(0, 28)}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal variant="curtain" duration={0.7} delay={0.08} className="lg:col-span-5">
              <EditorialImage
                src={introduction.imageSlot.src}
                aspect="4/5"
                placeholderCategory={introduction.imageSlot.category}
                placeholderLabel={introduction.imageSlot.label}
                alt={introduction.imageSlot.alt}
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Vision & Mission — Contrasting Editorial Blocks */}
      <section className="border-b border-border-subtle bg-surface-neutral py-14 lg:py-18">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col justify-between rounded-sm bg-ink-black p-8 text-white sm:p-12">
                <div>
                  <div className="mb-5 inline-flex items-center gap-3">
                    <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
                    <span className="eyebrow text-brand-primary">{visionMission.vision.eyebrow}</span>
                  </div>
                  <p className="font-display text-2xl font-semibold leading-snug tracking-tight text-white sm:text-[1.65rem]">
                    {visionMission.vision.text}
                  </p>
                </div>
                <p className="mt-8 border-t border-border-dark pt-5 font-mono text-xs uppercase tracking-[0.14em] text-white/50">
                  IKAS · Long-Term Direction
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-sm border border-border-subtle bg-surface-white p-8 sm:p-12">
                <div>
                  <div className="mb-5 inline-flex items-center gap-3">
                    <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
                    <span className="eyebrow text-brand-primary">
                      {visionMission.mission.eyebrow}
                    </span>
                  </div>
                  <p className="font-display text-2xl font-semibold leading-snug tracking-tight text-ink-black sm:text-[1.65rem]">
                    {visionMission.mission.text}
                  </p>
                </div>
                <p className="mt-8 border-t border-border-subtle pt-5 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                  IKAS · Daily Purpose
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 8 Core Values — Clean Swiss-Editorial Hairline Grid */}
      <section className="border-b border-border-subtle bg-surface-white py-14 lg:py-20">
        <Container>
          <SectionHeading eyebrow={coreValues.eyebrow} title={coreValues.heading} />

          <StaggerGroup stagger={0.055} className="mt-12 grid border-t border-ink-black/15 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.items.map((value, idx) => {
              const isLastInRowLg = (idx + 1) % 4 === 0;
              const isLastInRowSm = (idx + 1) % 2 === 0;
              return (
                <StaggerItem
                  key={value.number}
                  className={cn(
                    'group relative border-b border-ink-black/15 py-8 transition-colors duration-300 hover:bg-surface-neutral/60 sm:px-6 lg:px-7 lg:py-10',
                    !isLastInRowSm && 'sm:border-r',
                    !isLastInRowLg ? 'lg:border-r' : 'lg:border-r-0',
                    idx % 4 === 0 && 'lg:pl-0',
                    isLastInRowLg && 'lg:pr-0'
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[-1px] h-[2px] w-0 bg-brand-primary transition-all duration-300 group-hover:w-16"
                  />
                  <span className="font-display text-3xl font-light text-ink-black/25 transition-colors group-hover:text-brand-primary">
                    {value.number}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-ink-black">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-charcoal">
                    {value.description}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </Container>
      </section>

      {/* Our Team */}
      <TeamSection />

      {/* Management Structure */}
      <section className="border-b border-border-subtle bg-surface-neutral py-14 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow={managementStructure.eyebrow}
            title={managementStructure.heading}
            description={managementStructure.description}
          />

          <StaggerGroup stagger={0.05} className="mt-12 divide-y divide-border-subtle border-y border-border-subtle bg-surface-white">
            {managementStructure.roles.map((role, idx) => (
              <StaggerItem
                key={role.title}
                className="grid gap-3 px-6 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-8"
              >
                <div className="flex items-center gap-3 sm:col-span-3">
                  <span className="font-mono text-xs font-semibold text-brand-primary">
                    0{idx + 1}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">
                    {role.tier}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-ink-black sm:col-span-4">
                  {role.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-charcoal sm:col-span-5">
                  {role.responsibility}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Our People & Our Commitment */}
      <section className="bg-surface-white py-14 lg:py-20">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow={peopleAndCommitment.peopleEyebrow}
                title={peopleAndCommitment.peopleHeading}
                as="h3"
              />
              <p className="mt-5 text-base leading-relaxed text-ink-charcoal">
                {peopleAndCommitment.peopleText}
              </p>
              <div className="mt-7">
                <Button to="/approach" variant="outline">
                  <span>View Staff &amp; Quality Standards</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="border-l-2 border-brand-primary pl-6 sm:pl-8">
                <p className="eyebrow text-brand-primary">
                  {peopleAndCommitment.commitmentEyebrow}
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink-black sm:text-3xl">
                  {peopleAndCommitment.commitmentHeading}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-charcoal">
                  {peopleAndCommitment.commitmentParagraphs.map((p) => (
                    <p key={p.slice(0, 28)}>{p}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaBanner
        eyebrow="Work With IKAS"
        title="READY FOR A DEPENDABLE FACILITY OR EVENT PARTNER?"
        description="Tell us about your home, organisation or upcoming event and our team will prepare a clear, tailored service plan."
        primaryCtaLabel="Request a Quote"
        primaryCtaTo="/contact"
        secondaryCtaLabel="Explore Our Services"
        secondaryCtaTo="/services"
      />
    </>
  );
}
