import { Container } from '@/components/common/Container';
import { EditorialImage } from '@/components/common/EditorialImage';
import { Reveal } from '@/components/common/Reveal';
import { cn } from '@/utils/cn';

interface CeoMessageSectionProps {
  tone?: 'white' | 'neutral';
  className?: string;
}

/**
 * Magazine-editorial "A Word from the CEO" section.
 * Uses verified positioning from IKAS PROFILE.pdf (Page 15 — Our Commitment)
 * with clearly marked placeholders for the CEO's portrait and official name.
 */
export function CeoMessageSection({ tone = 'white', className }: CeoMessageSectionProps) {
  const isNeutral = tone === 'neutral';

  return (
    <section
      className={cn(
        'relative overflow-hidden border-t border-border-subtle py-14 lg:py-20',
        isNeutral ? 'bg-surface-neutral' : 'bg-surface-white',
        className
      )}
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Portrait Composition (5 cols) */}
          <Reveal variant="curtain" duration={0.7} className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:mx-0">
              {/* Architectural dark offset frame */}
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 top-6 left-6 hidden rounded-sm bg-ink-black sm:block"
              />
              {/* Thin vertical magenta editorial accent */}
              <div
                aria-hidden="true"
                className="absolute -left-4 top-10 hidden h-24 w-[3px] bg-brand-primary sm:block"
              />

              <div className="relative z-10">
                <EditorialImage
                  aspect="4/5"
                  placeholderCategory="Leadership Portrait · CEO"
                  placeholderLabel="Editorial portrait of the Managing Director & CEO of IKAS Integrated Facility Solutions Ltd"
                  alt="Managing Director and CEO of IKAS Integrated Facility Solutions Ltd"
                  className="shadow-[var(--shadow-editorial)]"
                />

                {/* Editorial dark caption bar anchored to portrait */}
                <div className="bg-ink-black px-6 py-4 text-white">
                  <p className="font-display text-sm font-bold tracking-tight text-white">
                    [Managing Director / CEO Name]
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-brand-primary">
                    Managing Director &amp; CEO · IKAS
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Magazine-Spread Editorial Letter (7 cols) */}
          <Reveal variant="fade-up" delay={0.1} className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-brand-primary" aria-hidden="true" />
              <span className="eyebrow text-brand-primary">A Word From the CEO</span>
            </div>

            {/* Oversized editorial opening quotation mark */}
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none block font-display text-7xl font-light leading-[0.6] text-brand-primary/30 select-none sm:text-8xl"
              >
                “
              </span>

              <blockquote className="mt-3 font-display text-2xl font-bold leading-[1.25] tracking-tight text-ink-black sm:text-3xl lg:text-[2rem]">
                A well-maintained environment is never just about appearance — it shapes health,
                comfort, productivity and the impression you leave on every person who walks in.
              </blockquote>
            </div>

            <div className="mt-7 space-y-4 text-base leading-relaxed text-ink-charcoal sm:text-[17px]">
              <p>
                When we founded IKAS Integrated Facility Solutions Ltd, our goal was simple: to
                give homeowners, businesses, institutions and event hosts in Uganda a single,
                dependable partner they can trust without hesitation.
              </p>
              <p>
                Whether our teams are maintaining a corporate workplace, preparing a private home,
                or coordinating a landmark celebration through IKAS Events, we hold ourselves to
                the same standard—trained people, structured systems, attention to detail and
                genuine respect for every client’s space. Our commitment is to take care of your
                environment so you can focus on what you do best.
              </p>
            </div>

            {/* Editorial Sign-Off & Hairline Rule */}
            <div className="mt-9 flex flex-col gap-5 border-t border-ink-black/15 pt-7 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-ink-black">
                  [Managing Director / CEO Name]
                </p>
                <p className="mt-0.5 text-sm text-ink-muted">
                  Managing Director &amp; Chief Executive Officer, IKAS Integrated Facility Solutions
                  Ltd
                </p>
              </div>

              <div className="shrink-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-primary">
                  Clean Spaces. Exceptional Service.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
