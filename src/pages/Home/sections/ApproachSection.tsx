import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { homeData } from '@/data/homeData';

export function ApproachSection() {
  const { approach } = homeData;

  return (
    <section className="bg-surface-white py-14 lg:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={approach.eyebrow}
            title={approach.heading}
            description={approach.description}
          />
          <div className="shrink-0">
            <Button to={approach.cta.to} variant="ghost">
              <span>{approach.cta.label}</span>
              <ArrowRight className="h-4 w-4 text-brand-primary transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        <Reveal className="mt-10">
          <ProcessTimeline stages={approach.stages} />
        </Reveal>
      </Container>
    </section>
  );
}
