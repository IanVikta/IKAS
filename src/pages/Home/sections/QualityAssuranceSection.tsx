import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { homeData } from '@/data/homeData';

export function QualityAssuranceSection() {
  const { qualityAssurance } = homeData;

  return (
    <section className="bg-surface-white py-14 lg:py-20">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Philosophy Column */}
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow={qualityAssurance.eyebrow}
              title={qualityAssurance.heading}
              description={qualityAssurance.description}
            />

            <blockquote className="mt-8 border-l-2 border-brand-primary pl-5 font-display text-base font-semibold leading-relaxed text-ink-black sm:text-lg">
              “{qualityAssurance.quote}”
            </blockquote>

            <div className="mt-8">
              <Button to={qualityAssurance.cta.to} variant="outline">
                <span>{qualityAssurance.cta.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>
          </Reveal>

          {/* Right Practices Grid */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-border-subtle bg-surface-neutral p-6 sm:p-8 lg:p-10">
              <p className="eyebrow mb-6 text-ink-muted">How IKAS Maintains Service Quality</p>
              <StaggerGroup stagger={0.055} className="grid gap-4 sm:grid-cols-2">
                {qualityAssurance.practices.map((practice) => (
                  <StaggerItem key={practice}>
                    <div className="flex h-full items-start gap-3 rounded-sm border border-border-subtle bg-surface-white p-4 text-sm font-medium text-ink-black">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                      <span>{practice}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
